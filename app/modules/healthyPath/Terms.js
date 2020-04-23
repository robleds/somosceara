import React from 'react';
import { Modal } from 'react-native';
import styled, { css } from 'styled-components/native';

import Col from '../common/Col';
import Space from '../common/Space';
import Text from '../common/Text';

const containerCss = css`
  background: rgba(0, 0, 0, 0.2);
  padding: 0 30px;
`;

const ProtectButton = styled.TouchableOpacity`
  background: #2f4aa7;
  padding: 15px 80px;
  border-radius: 8px;
`;

const Wrapper = styled.View`
  padding: 20px;
  border-radius: 20px;
  background: #f1f3f3;
  margin: 150px 0;
`;

const TermsText = styled.ScrollView`
  flex: 1;
`;

const Terms = ({ close }) => {
  return (
    <Modal animationType='slide' transparent visible>
      <Col flex={1} align='center' justify='center' css={containerCss}>
        <Wrapper>
          <TermsText showsVerticalScrollIndicator={false}>
            <Text align='center' size={18}>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ducimus
              autem consequuntur nobis aliquam, quisquam perspiciatis officia
              vero numquam ex eius porro aliquid harum dolorem sapiente, quasi
              facilis veniam eveniet est! Lorem ipsum, dolor sit amet
              consectetur adipisicing elit. Ducimus autem consequuntur nobis
              aliquam, quisquam perspiciatis officia vero numquam ex eius porro
              aliquid harum dolorem sapiente, quasi facilis veniam eveniet est!
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ducimus
              autem consequuntur nobis aliquam, quisquam perspiciatis officia
              vero numquam ex eius porro aliquid harum dolorem sapiente, quasi
              facilis veniam eveniet est!
            </Text>
          </TermsText>
          <Space height={30} />
          <ProtectButton onPress={close}>
            <Text weight='bold' size={18} color='#f1f3f3' align='center'>
              FECHAR
            </Text>
          </ProtectButton>
        </Wrapper>
      </Col>
    </Modal>
  );
};

export default Terms;
