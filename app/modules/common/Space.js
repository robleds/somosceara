import styled from 'styled-components/native';

const Space = styled.View`
  ${p => (p.width ? `width: ${p.width.toFixed()}px;` : '')}
  ${p => (p.height ? `height: ${p.height.toFixed()}px;` : '')}
`;

export default Space;
