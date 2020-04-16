import { useNavigation } from '@react-navigation/native';
import React, { useCallback } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import plantao from '../assets/images/plantao.png';
import Space from '../components/Space';

const options = [
  {
    label: 'Plantão Corona Vírus - Chat',
    description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
    route: 'Chat',
    img: plantao,
  },
  {
    label: 'Ceará Caminhos Seguros',
    description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
    route: 'SafePaths',
    img: plantao,
  },
  {
    label: 'Em breve',
    description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
    img: plantao,
  },
  {
    label: 'Em breve',
    description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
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
          {index > 0 && <Space height={20} />}
          <TouchableOpacity
            style={styles.card}
            onPress={() => handleClick(option.route)}>
            <Image source={option.img} />
            <Space width={15} />
            <View style={{ flexDirection: 'column' }}>
              <Text>{option.label}</Text>
              <Text>{option.description}</Text>
            </View>
          </TouchableOpacity>
        </React.Fragment>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  card: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 20,
    borderRadius: 4,
  },
});

export default Home;
