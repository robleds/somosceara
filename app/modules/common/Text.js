import React from 'react';
import styled from 'styled-components/native';

const Container = styled.Text`
  color: ${p => p.color || '#333'};
  font-size: ${p => (p.size ? `${p.size}px` : '14px')};
  font-weight: ${p => p.weight || '500'};
  text-align: ${p => p.align || 'left'};
  font-family: 'Nunito';
  ${p => p.css};
`;

const Text = ({ children, ...props }) => {
  return <Container {...props}>{children}</Container>;
};

export default Text;
