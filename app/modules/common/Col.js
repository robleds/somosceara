import React from 'react';
import styled from 'styled-components/native';

const Container = styled.View`
  flex-direction: column;
  align-items: ${p => p.justify || 'center'};
  justify-content: ${p => p.align || 'center'};
  flex: ${p => p.flex || '0 1 auto'};
  ${p => p.css}
`;

const Col = ({ children, ...props }) => {
  return <Container {...props}>{children}</Container>;
};

export default Col;
