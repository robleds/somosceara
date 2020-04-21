import React from 'react';
import styled from 'styled-components/native';

const Container = styled.View`
  flex-direction: column;
  align-items: ${props => props.justify || 'center'};
  justify-content: ${props => props.align || 'center'};
  flex: ${props => props.flex || '0 1 auto'};
`;

const Col = ({ children, ...props }) => {
  return <Container {...props}>{children}</Container>;
};

export default Col;
