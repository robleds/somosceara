import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text } from 'react-native';
import { RectButton } from 'react-native-gesture-handler';
import {
  PERMISSIONS,
  RESULTS,
  check,
  request,
  requestNotifications,
} from 'react-native-permissions';

import safePaths from '../assets/images/safePaths.png';
import safePathsActivated from '../assets/images/safePathsActivated.png';
import DeactivateModal from '../components/DeactivateModal';
import Space from '../components/Space';
import { PARTICIPATE } from '../constants/storage';
import { GetStoreData, SetStoreData } from '../helpers/General';
import BackgroundTaskServices from '../services/BackgroundTaskService';
import LocationServices from '../services/LocationService';
import { isPlatformiOS } from '../Util';

const StateEnum = {
  UNKNOWN: 0,
  AT_RISK: 1,
  NO_CONTACT: 2,
};

const PermissionStatusEnum = {
  UNKNOWN: 0,
  GRANTED: 1,
  DENIED: 2,
};

const SafePaths = () => {
  const [isActivated, setIsActivated] = useState(false);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [currentState, setCurrentState] = useState(StateEnum.UNKNOWN);
  const [locationPermission, setLocationPermission] = useState(
    PermissionStatusEnum.UNKNOWN,
  );
  const [notificationPermission, setNotificationPermission] = useState(
    PermissionStatusEnum.UNKNOWN,
  );
  const navigation = useNavigation();

  const requestLocation = async () => {
    let locationPermission;
    if (isPlatformiOS()) {
      locationPermission = PERMISSIONS.IOS.LOCATION_ALWAYS;
    } else {
      locationPermission = PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
    }
    const result = await request(locationPermission);

    switch (result) {
      case RESULTS.GRANTED:
        setLocationPermission(PermissionStatusEnum.GRANTED);
        return PermissionStatusEnum.GRANTED;
      case RESULTS.UNAVAILABLE:
      case RESULTS.BLOCKED:
        setLocationPermission(PermissionStatusEnum.DENIED);
        break;
    }
  };

  const requestNotification = async () => {
    const { status } = await requestNotifications(['alert', 'badge', 'sound']);

    switch (status) {
      case RESULTS.GRANTED:
        setNotificationPermission(PermissionStatusEnum.GRANTED);
        return PermissionStatusEnum.GRANTED;
      case RESULTS.UNAVAILABLE:
      case RESULTS.BLOCKED:
        setNotificationPermission(PermissionStatusEnum.DENIED);
        break;
    }
  };

  const handleActivateLocation = useCallback(async () => {
    if (isActivated) return;

    if (!(locationPermission !== PermissionStatusEnum.UNKNOWN)) {
      const granted = await requestLocation();

      if (!granted) return;
    }

    if (!(notificationPermission !== PermissionStatusEnum.UNKNOWN)) {
      const granted = await requestNotification();
      if (!granted) return;
    }

    await SetStoreData(PARTICIPATE, 'true');
    LocationServices.start();
    setIsActivated(true);
  }, [isActivated, locationPermission, notificationPermission]);

  const handleDeactivateLocation = useCallback(async () => {
    LocationServices.stop();
    BackgroundTaskServices.stop();
    setIsActivated(false);
    setModalIsOpen(false);
  }, []);

  /*  const checkIfUserAtRisk = () => {
    BackgroundTaskServices.start();
    // already set on 12h timer, but run when this screen opens too
    checkIntersect();

    GetStoreData('CROSSED_PATHS').then(dayBin => {
      dayBin = JSON.parse(dayBin);
      if (dayBin !== null && dayBin.reduce((a, b) => a + b, 0) > 0) {
        console.log('Found crossed paths');
        setCurrentState(StateEnum.AT_RISK);
      } else {
        console.log("Can't find crossed paths");
        setCurrentState(StateEnum.NO_CONTACT);
      }
    });
  }; */

  useEffect(() => {
    const loadIsActivated = async () => {
      const isActivatedFromStorage = await GetStoreData(PARTICIPATE);

      setIsActivated(isActivatedFromStorage === 'true');
    };
    loadIsActivated();
  }, []);

  useEffect(() => {
    const loadPermisson = async () => {
      let locationPermission;
      if (isPlatformiOS()) {
        locationPermission = PERMISSIONS.IOS.LOCATION_ALWAYS;
      } else {
        locationPermission = PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
      }
      const result = await check(locationPermission);

      switch (result) {
        case RESULTS.GRANTED:
          LocationServices.start();
          //checkIfUserAtRisk();
          return;
        case RESULTS.UNAVAILABLE:
        case RESULTS.BLOCKED:
          console.log('NO LOCATION');
          LocationServices.stop();
          setCurrentState(StateEnum.UNKNOWN);
      }
    };

    loadPermisson();
  }, []);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={{ alignItems: 'center' }}>
      {modalIsOpen && (
        <DeactivateModal
          handleDeactivateLocation={handleDeactivateLocation}
          close={() => setModalIsOpen(false)}
        />
      )}
      <Image
        source={isActivated ? safePathsActivated : safePaths}
        style={styles.image}
      />
      <Space height={20} />
      <Text style={styles.title}>Ceará Caminho Seguros</Text>
      <Space height={10} />
      <Text style={styles.description}>
        {isActivated
          ? 'Você está contribuindo com um projeto que salva vidas'
          : 'Seja notificado se vocẽ cruzar o caminho de alguém diagnosticado positivo para COVID-19 e contribua com um projeto que salva vidas'}
      </Text>
      <Space height={40} />
      <RectButton
        onPress={
          () =>
            console.log('navigate to Terms') /* navigation.navigate('Terms')*/
        }>
        <Text style={styles.terms}>TERMOS DE USO</Text>
      </RectButton>
      <Space height={40} />
      <RectButton
        style={isActivated ? styles.activatedButton : styles.activateButton}
        onPress={handleActivateLocation}>
        <Text
          style={
            isActivated ? styles.activatedButtonText : styles.activateButtonText
          }>
          {isActivated ? 'ATIVADO' : 'ATIVAR LOCALIZAÇÃO'}
        </Text>
      </RectButton>
      {isActivated && (
        <>
          <Space height={30} />
          <RectButton onPress={() => setModalIsOpen(true)}>
            <Text style={styles.terms}>DESATIVAR E APAGAR DADOS</Text>
          </RectButton>
        </>
      )}
      <Space height={80} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 40,
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#4274d7',
  },
  title: {
    color: '#fff',
    fontSize: 40,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  description: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  terms: {
    color: '#fff',
    fontSize: 18,
    borderBottomColor: '#fff',
    borderBottomWidth: 1,
  },
  activatedButton: {
    width: '100%',
    padding: 15,
    borderRadius: 12,
    backgroundColor: '#00b25c',
  },
  activateButton: {
    width: '100%',
    padding: 15,
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  activatedButtonText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
  },
  activateButtonText: {
    color: '#4274d7',
    fontSize: 18,
    textAlign: 'center',
  },
  image: {
    width: 250,
    height: 250,
  },
});

export default SafePaths;
