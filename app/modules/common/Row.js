import React from 'react';
import styled from 'styled-components/native';

const Container = styled.View`
  flex-direction: row;
  align-items: ${props => props.justify || 'center'};
  justify-content: ${props => props.align || 'center'};
  flex: ${props => props.flex || '0 1 auto'};
`;

const Row = ({ children, ...props }) => {
  return <Container {...props}>{children}</Container>;
};

export default Row;
