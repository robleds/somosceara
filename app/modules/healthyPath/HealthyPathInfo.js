import React from 'react';
import { RectButton } from 'react-native-gesture-handler';
import { css } from 'styled-components/native';

import Space from '../common/Space';
import Text from '../common/Text';

const paddingCss = css`
  padding: 0 20px;
`;

const termsCss = css`
  border-bottom-width: 1px;
  border-bottom-color: #313131;
`;

const HealthyPathInfo = ({ setTermsModalIsOpen }) => {
  return (
    <>
      <Space height={40} />
      <Text align='center' size={22}>
        Você será avisado(a) ao cruzar com alguém com sintomas de COVID-19.
      </Text>
      <Space height={20} />
      <Text align='center' size={22} css={paddingCss}>
        Fique protegido(a) e ajude a proteger os outros!
      </Text>
      <Space height={20} />
      <RectButton onPress={() => setTermsModalIsOpen(true)}>
        <Text size={12} css={termsCss}>
          TERMOS DE USO
        </Text>
      </RectButton>
      <Space height={40} />
    </>
  );
};

export default HealthyPathInfo;
