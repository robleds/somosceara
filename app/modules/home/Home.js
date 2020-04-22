import React, { useEffect } from 'react';
import styled from 'styled-components/native';

import Space from '../common/Space';
import Text from '../common/Text';
import Banner from './Banner';
import Options from './Options';
import TweetCard from './TweetCard';

const TWITTER_OAUTH2_BEARER =
  'AAAAAAAAAAAAAAAAAAAAAB8jDwEAAAAAEzMD4qcw6w7JwMlAKBCv8BEZ6Dk%3DYglIFTq2MtesVW38aDBrqp67h4ycLbCPTsWAjfG7N61l4y4nRK';

const Container = styled.ScrollView`
  flex: 1;
  padding: 10px;
  background: #fff;
`;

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
        setTweet(data);
      } catch (err) {
        console.log(err);
      }
    };

    loadTweet();
  }, []);

  return (
    <Container>
      <Banner />
      <Space height={46} />
      <Text size={22} weight='bold' color='#313131'>
        Como podemos te ajudar?
      </Text>
      <Space height={36} />
      <Options />
      <Space height={50} />
      <Text size={18} weight='bold' color='#313131'>
        Mensagem do governador
      </Text>
      <Space height={10} />
      {tweet && <TweetCard tweet={tweet} />}
      <Space height={80} />
    </Container>
  );
};

export default Home;
