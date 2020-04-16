import { useNavigation } from '@react-navigation/native';
import React, { useCallback } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';

import plantao from '../assets/images/plantao.png';
import Space from '../components/Space';

const options = [
  {
    label: 'Plantão Corona Vírus',
    route: 'Chat',
    img: plantao,
  },
  {
    label: 'Caminho Seguros',
    route: 'SafePaths',
    img: plantao,
  },
  {
    label: 'Em breve',
    img: plantao,
  },
  {
    label: 'Em breve',
    img: plantao,
  },
];

const Home = () => {
  const navigation = useNavigation();

  const handleClick = useCallback(route => {
    if (!route) return;

    navigation.navigate(route);
  }, []);

  return (
    <ScrollView style={styles.container}>
      {options.map((option, index) => (
        <React.Fragment key={String(index)}>
          {index > 0 && <Space height={40} />}
          <TouchableOpacity
            style={styles.card}
            onPress={() => handleClick(option.route)}>
            <Image source={option.img} />
            <Space width={20} />
            <Text>{option.label}</Text>
          </TouchableOpacity>
        </React.Fragment>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  card: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default Home;
