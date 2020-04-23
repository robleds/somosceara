import React from 'react';
import { TouchableOpacity } from 'react-native';
import { RectButton } from 'react-native-gesture-handler';
import styled from 'styled-components/native';

import Space from '../common/Space';
import Text from '../common/Text';

const ProtectButton = styled(RectButton)`
  background: ${props => (props.isActivated ? '#2F4AA7' : '#F1F3F3')};
  padding: 15px 80px;
  border-radius: 52px;
`;

const HealthyPathActions = ({
  isActivated,
  handleActivateLocation,
  setDeactivateModalIsOpen,
}) => {
  return (
    <>
      <ProtectButton isActivated={isActivated} onPress={handleActivateLocation}>
        <Text
          weight='bold'
          size={22}
          color={isActivated ? '#F1F3F3' : '#2F4AA7'}>
          {isActivated ? 'Protegido!' : 'Proteger'}
        </Text>
      </ProtectButton>
      {isActivated && (
        <>
          <Space height={30} />
          <TouchableOpacity onPress={() => setDeactivateModalIsOpen(true)}>
            <Text size={12}>DESATIVAR E APAGAR DADOS</Text>
          </TouchableOpacity>
        </>
      )}
    </>
  );
};

export default HealthyPathActions;
