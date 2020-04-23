import React from 'react';
import { ActivityIndicator } from 'react-native';
import { css } from 'styled-components/native';

import Row from './Row';

const rowCss = css`
  background: #fff;
`;

const Loading = () => {
  return (
    <Row flex={1} css={rowCss} align='center' justify='center'>
      <ActivityIndicator size='large' color='#52df9a' />
    </Row>
  );
};

export default Loading;
