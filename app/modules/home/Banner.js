import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { RectButton } from 'react-native-gesture-handler';
import styled, { css } from 'styled-components/native';

import chat from '../../assets/images/chat.png';
import logo from '../../assets/images/logo-green.png';
import Row from '../common/Row';
import Space from '../common/Space';
import Text from '../common/Text';

const Logo = styled.Image`
  width: 180px;
`;

const chatCss = css`
  padding: 20px;
  background: #52df9a;
  border-radius: 12px;
`;

const ChatLogo = styled.Image`
  width: 80px;
  height: 80px;
  border-radius: 12px;
`;

const chatInfoCss = css`
  max-width: 220px;
`;

const Banner = () => {
  const navigation = useNavigation();

  return (
    <>
      <Space height={100} />
      <Logo source={logo} />
      <Space height={40} />
      <RectButton onPress={() => navigation.navigate('Chat')}>
        <Row align='center' css={chatCss}>
          <ChatLogo source={chat} />
          <Space width={20} />
          <Text size={18} weight='bold' color='#fff' css={chatInfoCss}>
            Atendimento online por profissionais de saúde e informações sobre o
            novo coronavírus.
          </Text>
        </Row>
      </RectButton>
    </>
  );
};

export default Banner;
