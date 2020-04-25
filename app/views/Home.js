import { useNavigation } from '@react-navigation/native';
import { format, parseISO } from 'date-fns';
import { pt } from 'date-fns/locale';
import React, { useCallback } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import styled from 'styled-components';

import chat from '../assets/images/chat.png';
import health from '../assets/images/health.png';
import logo from '../assets/images/logo-green.png';
import paths from '../assets/images/paths.png';
import unit from '../assets/images/unit.png';
import Space from '../components/Space';

const options = [
  {
    label: 'Atendimento Online 24h',
    route: 'Chat',
    img: health,
  },
  {
    label: 'Unidades de Saúde',
    route: 'Units',
    img: unit,
  },
  {
    label: 'Caminho Saudável',
    route: 'SafePaths',
    img: paths,
  },
];

const TweetView = styled.View`
  display: flex;
  border: 1px solid #5260dd;
  background: #eaeeed;
  border-radius: 12px;
  padding: 6% 4%;
  position: relative;
  width: 90%;
`;

const TwitterPicture = styled.Image`
  background: #333;
  position: absolute;
  width: 64px;
  height: 64px;
  border-radius: 32px;
  top: -30px;
  left: +285px;
`;

const TweetText = styled.Text`
  color: #313131;
  font-size: 16px;
  font-family: 'Nunito';
`;

const Date = styled.Text`
  margin-top: 1%;
  color: #606060;
`;

const Tweet = ({ tweet }) => {
  console.log('tweet', tweet[0].created_at);
  const date = tweet[0].created_at.substring(4, 7).replace('Apr', 'Abr');
  const day = tweet[0].created_at.substring(7, 10);
  const hour = tweet[0].created_at.substring(11, 16);
  return (
    <React.Fragment>
      <TweetView>
        <TwitterPicture
          source={{
            uri:
              'https://pbs.twimg.com/profile_images/1242847625365393411/PSBtrs3V_400x400.jpg',
          }}
        />
        {tweet ? (
          <View>
            <TweetText>{tweet[0].text}</TweetText>
            <Date>{`${day} de ${date} às ${hour}`}</Date>
          </View>
        ) : null}
      </TweetView>
    </React.Fragment>
  );
};

const Home = () => {
  const navigation = useNavigation();
  const [tweet, setTweet] = React.useState(null);

  const handleClick = useCallback(
    route => {
      if (!route) return;

      navigation.navigate(route);
    },
    [navigation],
  );

  const TWITTER_OAUTH2_BEARER =
    'AAAAAAAAAAAAAAAAAAAAAB8jDwEAAAAAEzMD4qcw6w7JwMlAKBCv8BEZ6Dk%3DYglIFTq2MtesVW38aDBrqp67h4ycLbCPTsWAjfG7N61l4y4nRK';

  React.useEffect(() => {
    fetch(
      'https://api.twitter.com/1.1/statuses/user_timeline.json?screen_name=camilosantanace&count=1',
      {
        headers: {
          Authorization: `Bearer ${TWITTER_OAUTH2_BEARER}`,
        },
      },
    )
      .then(function(response) {
        response.json().then(function(data) {
          setTweet(data);
        });
      })
      .catch(function(err) {
        console.log(err);
      });
  }, []);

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
      <View>{tweet ? <Tweet tweet={tweet} /> : null}</View>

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
