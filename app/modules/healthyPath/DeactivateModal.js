import React from 'react';
import { Image, Modal } from 'react-native';
import styled, { css } from 'styled-components/native';

import covid from '../../assets/images/covid.png';
import Col from '../common/Col';
import Row from '../common/Row';
import Space from '../common/Space';
import Text from '../common/Text';

const containerCss = css`
  background: rgba(0, 0, 0, 0.2);
  padding: 0 30px;
`;

const wrapperCss = css`
  padding: 30px;
  border-radius: 20px;
  background: #ff7311;
`;

const Button = styled.TouchableOpacity.attrs({
  activeOpacity: 0.9,
})`
  flex: 1;
  padding: 15px;
  border-radius: 52px;
  background: ${p => (p.confirmButton ? '#f2362e' : '#fff')};
`;

const DeactivateModal = ({ handleDeactivateLocation, close }) => {
  return (
    <Modal animationType='slide' transparent visible>
      <Col flex={1} align='center' justify='center' css={containerCss}>
        <Col align='center' css={wrapperCss}>
          <Space height={30} />
          <Image source={covid} />
          <Space height={30} />
          <Text color='#313131' size={18} align='center'>
            Você poderá ficar desprotegido(a) contra o coronavírus.
          </Text>
          <Space height={20} />
          <Text color='#313131' size={18} align='center'>
            Tem certeza que deseja desativar?
          </Text>
          <Space height={40} />
          <Row align='center' justify='center'>
            <Button onPress={close}>
              <Text color='#313131' size={18} align='center'>
                VOLTAR
              </Text>
            </Button>
            <Space width={10} />
            <Button confirmButton onPress={handleDeactivateLocation}>
              <Text color='#fff' size={18} align='center'>
                DESATIVAR
              </Text>
            </Button>
          </Row>
        </Col>
      </Col>
    </Modal>
  );
};

export default DeactivateModal;
