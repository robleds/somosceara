import { useNavigation } from '@react-navigation/native';
import React, { useCallback } from 'react';
import styled from 'styled-components/native';

import health from '../../assets/images/health.png';
import paths from '../../assets/images/paths.png';
import unit from '../../assets/images/unit.png';
import Row from '../common/Row';
import Space from '../common/Space';
import Text from '../common/Text';

const Card = styled.TouchableOpacity`
  flex: 1;
  flex-direction: column;
  align-items: center;
  padding: 10px 5px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 10px 5px 5px #dbd8d7;
  elevation: 20;
`;

const Logo = styled.Image`
  height: 50px;
`;

const options = [
  {
    label: 'Atendimento Online 24h',
    route: 'Chat',
    img: health,
  },
  {
    label: 'Unidades de Saúde',
    route: 'UPAs',
    img: unit,
  },
  {
    label: 'Caminho Saudável',
    route: 'HealthyPath',
    img: paths,
  },
];

const Options = () => {
  const navigation = useNavigation();
  const handleClick = useCallback(
    route => {
      navigation.navigate(route);
    },
    [navigation],
  );

  return (
    <Row align='center'>
      {options.map((option, index) => (
        <React.Fragment key={String(index)}>
          {index > 0 && <Space width={20} />}
          <Card onPress={() => handleClick(option.route)}>
            <Logo source={option.img} />
            <Space height={15} />
            <Text size={16} weight='600' align='center' color='#1855AD'>
              {option.label}
            </Text>
          </Card>
        </React.Fragment>
      ))}
    </Row>
  );
};

export default Options;
