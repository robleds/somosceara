import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useEffect, useState } from 'react';
import { RectButton } from 'react-native-gesture-handler';
import {
  PERMISSIONS,
  RESULTS,
  check,
  request,
  requestNotifications,
} from 'react-native-permissions';
import { SvgXml } from 'react-native-svg';
import styled from 'styled-components';

import activatedSafePaths from '../assets/svgs/activatedSafePaths';
import blueCircle from '../assets/svgs/blueCircle';
import orangeCircle from '../assets/svgs/orangeCircle';
import safePaths from '../assets/svgs/safePaths';
import DeactivateModal from '../components/DeactivateModal';
import Space from '../components/Space';
import { PARTICIPATE } from '../constants/storage';
import { GetStoreData, SetStoreData } from '../helpers/General';
import BackgroundTaskServices from '../services/BackgroundTaskService';
import LocationServices from '../services/LocationService';
import { isPlatformiOS } from '../Util';

const Container = styled.View`
  background: #52df9a;
  display: flex;
  flex-direction: column;
`;

const Wrapper = styled.View`
  margin-top: 25%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const CustomSvg = styled(SvgXml)`
  max-height: 30%;
`;

const ProtectButton = styled(RectButton)`
  background: ${props => (props.isActivated ? '#2F4AA7' : '#F1F3F3')};
  padding: 5% 18%;
  border-radius: 40px;
`;

const ProtectButtonText = styled.Text`
  font-weight: bold;
  color: ${props => (props.isActivated ? '#F1F3F3' : '#2F4AA7')};
`;

const CustomText = styled.Text`
  margin-top: 5%;
  text-align: center;
  padding: ${props => (props.isMain ? '0 10%' : '0 20%')};
  font-size: 18px;
`;

const TermsText = styled.Text`
  text-align: center;
  padding: 0 10%;
  font-size: 12px;
`;

const BackgroundSvg = styled(SvgXml)`
  position: absolute;
  left: ${props => (props.isTop ? '-30%' : '60%')};
  top: ${props => (props.isTop ? '-63%' : '20%')};
  max-width: 50%;
  transform: ${props => (props.isTop ? 'rotate(-30deg)' : 'rotate(60deg)')};
`;

const DeactivateButton = styled.TouchableOpacity``;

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
    <Container>
      <BackgroundSvg isTop xml={isActivated ? blueCircle : orangeCircle} />
      <BackgroundSvg xml={isActivated ? blueCircle : orangeCircle} />
      <Wrapper>
        {modalIsOpen && (
          <DeactivateModal
            handleDeactivateLocation={handleDeactivateLocation}
            close={() => setModalIsOpen(false)}
          />
        )}
        <CustomSvg xml={isActivated ? activatedSafePaths : safePaths} />
        <CustomText isMain>
          Você será avisado(a) ao cruzar com alguém com sintomas de COVID-19.
        </CustomText>
        <CustomText>Fique protegido(a) e ajude a proteger os outros</CustomText>
        <Space height={10} />
        <RectButton
          onPress={
            () =>
              console.log('navigate to Terms') /* navigation.navigate('Terms')*/
          }>
          <TermsText>TERMOS DE USO</TermsText>
        </RectButton>
        <Space height={40} />
        <ProtectButton
          isActivated={isActivated}
          onPress={handleActivateLocation}>
          <ProtectButtonText isActivated={isActivated}>
            {isActivated ? 'Protegido!' : 'Proteger'}
          </ProtectButtonText>
        </ProtectButton>
        {isActivated && (
          <>
            <Space height={30} />
            <DeactivateButton onPress={() => setModalIsOpen(true)}>
              <TermsText>DESATIVAR E APAGAR DADOS</TermsText>
            </DeactivateButton>
          </>
        )}
        <Space height={50} />
      </Wrapper>
    </Container>
  );
};

SafePaths.navigationOptions = {};

export default SafePaths;
