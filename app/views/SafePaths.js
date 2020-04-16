import AsyncStorage from '@react-native-community/async-storage';
import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { RectButton } from 'react-native-gesture-handler';

import safePaths from '../assets/images/safePaths.png';
import safePathsActivated from '../assets/images/safePathsActivated.png';
import DeactivateModal from '../components/DeactivateModal';
import Space from '../components/Space';

const SafePaths = () => {
  const [isActivated, setIsActivated] = useState(false);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const navigation = useNavigation();

  const handleActivateLocation = useCallback(async () => {
    if (isActivated) return;

    await AsyncStorage.setItem('activated', 'activated');
    setIsActivated(true);
  }, [isActivated]);

  const handleDeactivateLocation = useCallback(async () => {
    await AsyncStorage.removeItem('activated');
    setIsActivated(false);
    setModalIsOpen(false);
  }, []);

  useEffect(() => {
    const loadIsActiveFromStorage = async () => {
      const isActivateFromStorage = await AsyncStorage.getItem('activated');
      setIsActivated(!!isActivateFromStorage);
    };
    loadIsActiveFromStorage();
  }, []);

  return (
    <View style={styles.container}>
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
      <RectButton onPress={() => navigation.navigate('Terms')}>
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 40,
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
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
