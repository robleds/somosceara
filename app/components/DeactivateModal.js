import React from 'react';
import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import shield from '../assets/images/shield.png';
import Space from './Space';

const DeactivateModal = ({ handleDeactivateLocation, close }) => {
  return (
    <Modal animationType='slide' transparent visible>
      <View style={styles.container}>
        <View style={styles.wrapper}>
          <Image style={styles.image} source={shield} />
          <Space height={20} />
          <Text style={styles.description}>
            Ao Clicar em desativar você deixará de contribuir com o projeto.
            Você tem certeza
          </Text>
          <Space height={40} />
          <View style={styles.buttonWrapper}>
            <TouchableOpacity
              style={styles.button}
              onPress={handleDeactivateLocation}
              activeOpacity={0.9}>
              <Text style={styles.deactivateText}>DESATIVAR</Text>
            </TouchableOpacity>

            <Space width={20} />

            <TouchableOpacity
              style={styles.button}
              onPress={close}
              activeOpacity={0.9}>
              <Text style={styles.closeText}>VOLTAR</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  image: {
    width: 150,
    height: 150,
  },
  container: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  wrapper: {
    padding: 40,
    borderRadius: 20,
    backgroundColor: 'red',
    flexDirection: 'column',
    alignItems: 'center',
  },
  description: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  buttonWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    flex: 1,
    padding: 15,
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  deactivateText: {
    color: '#f2362e',
    fontSize: 18,
    textAlign: 'center',
  },
  closeText: {
    color: '#00b25c',
    fontSize: 18,
    textAlign: 'center',
  },
});

export default DeactivateModal;
