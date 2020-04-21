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

import chat from '../../assets/images/chat.png';
import health from '../../assets/images/health.png';
import logo from '../../assets/images/logo-green.png';
import paths from '../../assets/images/paths.png';
import unit from '../../assets/images/unit.png';
import Space from '../common/Space';

const options = [
  {
    label: 'Atendimento de Saúde',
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

const Home = () => {
  const navigation = useNavigation();

  const handleClick = useCallback(
    route => {
      if (!route) return;

      navigation.navigate(route);
    },
    [navigation],
  );

  return (
    <ScrollView style={styles.container}>
      <Image source={logo} style={styles.logo} />
      <Space height={50} />
      <View style={styles.chat}>
        <Image source={chat} style={styles.chatImage} />
        <Space width={20} />
        <Text style={styles.chatInfo}>
          Atendimento online por profissionais de saúde e informações sobre o
          novo coronavírus.
        </Text>
      </View>
      <Space height={46} />
      <Text style={styles.title}>Como podemos te ajudar?</Text>
      <Space height={36} />

      <View style={styles.options}>
        {options.map((option, index) => (
          <React.Fragment key={String(index)}>
            {index > 0 && <Space width={20} />}
            <TouchableOpacity
              style={styles.card}
              onPress={() => handleClick(option.route)}>
              <Image source={option.img} style={styles.cardImage} />
              <Space height={15} />
              <Text style={styles.cardText}>{option.label}</Text>
            </TouchableOpacity>
          </React.Fragment>
        ))}
      </View>
      <Space height={50} />
      <Text style={styles.governator}>Mensagem do governador</Text>
      <Space height={10} />
      <View>
        <Text>Em progresso...</Text>
      </View>

      <Space height={80} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    backgroundColor: '#fff',
  },
  logo: {
    width: 250,
  },
  chat: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#52DF9A',
    borderRadius: 12,
  },
  chatImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  chatInfo: {
    maxWidth: 200,
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'Nunito',
    color: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    fontFamily: 'Nunito',
    color: '#313131',
  },
  options: {
    display: 'flex',
    flexDirection: 'row',
  },
  card: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    padding: 5,
  },
  cardImage: {
    height: 50,
  },
  cardText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Nunito',
    textAlign: 'center',
    color: '#1855AD',
  },
  governator: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'Nunito',
    color: '#313131',
  },
});

export default Home;
