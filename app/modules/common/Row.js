import React from 'react';
import styled from 'styled-components/native';

const Container = styled.View`
  flex-direction: row;
  align-items: ${p => p.align || 'center'};
  justify-content: ${p => p.justify || 'center'};
  flex: ${p => p.flex || '0 1 auto'};
  ${p => p.css}
`;

const Row = ({ children, ...props }) => {
  return <Container {...props}>{children}</Container>;
};

export default Row;
