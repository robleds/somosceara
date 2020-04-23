import React, { useEffect } from 'react';
import { View } from 'react-native';
// import { SvgXml } from 'react-native-svg';
import styled from 'styled-components/native';

import bgHome from '../../assets/images/bg-home.png';
// import radial from '../../assets/svgs/radial';
import Space from '../common/Space';
import Text from '../common/Text';
import Banner from './Banner';
import Options from './Options';
import TweetCard from './TweetCard';

const TWITTER_OAUTH2_BEARER =
  'AAAAAAAAAAAAAAAAAAAAAB8jDwEAAAAAEzMD4qcw6w7JwMlAKBCv8BEZ6Dk%3DYglIFTq2MtesVW38aDBrqp67h4ycLbCPTsWAjfG7N61l4y4nRK';

const Container = styled.ScrollView`
  flex: 1;
  background: #eaedec;
`;

const Bg = styled.Image`
  position: absolute;
  top: 0;
  right: -180px;
`;

// const Radial = styled(SvgXml)`
//   position: absolute;
//   top: -2px;
//   right: 0;
//   left: 0;
//   z-index: -10;
//   height: 100%;
// `;

const Home = () => {
  const [tweet, setTweet] = React.useState(null);

  useEffect(() => {
    const loadTweet = async () => {
      try {
        const response = await fetch(
          'https://api.twitter.com/1.1/statuses/user_timeline.json?screen_name=camilosantanace&count=1',
          {
            headers: {
              Authorization: `Bearer ${TWITTER_OAUTH2_BEARER}`,
            },
          },
        );

        const data = await response.json();
        setTweet(data[0]);
      } catch (err) {
        console.log(err);
      }
    };

    loadTweet();
  }, []);

  return (
    <Container>
      <Bg source={bgHome} />
      {/*<Radial xml={radial} />*/}
      <View style={{ paddingHorizontal: 20, paddingVertical: 30 }}>
        <Banner />
        <Space height={40} />
        <Text size={22} weight='bold' color='#313131'>
          Como podemos te ajudar?
        </Text>
        <Space height={20} />
        <Options />
        <Space height={40} />
        <Text size={18} weight='bold' color='#313131'>
          Mensagem do governador
        </Text>
        {tweet && (
          <>
            <Space height={20} />
            <TweetCard tweet={tweet} />
          </>
        )}
      </View>
      <Space height={50} />
    </Container>
  );
};

export default Home;
