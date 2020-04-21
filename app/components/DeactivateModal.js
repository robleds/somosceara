import React from 'react';
import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SvgXml } from 'react-native-svg';
import styled from 'styled-components';

import covid from '../assets/svgs/covid';
//import covid from '../assets/images/covid.png';
import Space from './Space';

const SvgContainer = styled(SvgXml)`
  max-width: 80%;
`;

const DeactivateModal = ({ handleDeactivateLocation, close }) => {
  return (
    <Modal animationType='slide' transparent visible>
      <View style={styles.container}>
        <View style={styles.wrapper}>
          <SvgContainer xml={covid} />
          <Text style={styles.description}>
            Você poderá ficar desprotegido(a) contra o coronavírus.
          </Text>
          <Text style={styles.description}>
            Tem certeza que deseja desativar?
          </Text>
          <Space height={10} />
          <View style={styles.buttonWrapper}>
            <TouchableOpacity
              style={styles.button}
              onPress={close}
              activeOpacity={0.9}>
              <Text style={styles.closeText}>VOLTAR</Text>
            </TouchableOpacity>

            <Space width={10} />

            <TouchableOpacity
              style={styles.deactivateButton}
              onPress={handleDeactivateLocation}
              activeOpacity={0.9}>
              <Text style={styles.deactivateText}>DESATIVAR</Text>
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
    padding: 15,
    borderRadius: 20,
    backgroundColor: '#FF7311',
    flexDirection: 'column',
    alignItems: 'center',
  },
  description: {
    color: '#313131',
    fontSize: 20,
    textAlign: 'center',
    marginTop: '3%',
    paddingLeft: '3%',
    paddingRight: '3%',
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
  deactivateButton: {
    flex: 1,
    padding: 15,
    borderRadius: 12,
    backgroundColor: '#f2362e',
  },
  deactivateText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
  },
  closeText: {
    color: '#313131',
    fontSize: 18,
    textAlign: 'center',
  },
});

export default DeactivateModal;
