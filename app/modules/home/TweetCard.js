import { useNavigation } from '@react-navigation/native';
import { format } from 'date-fns';
import pt from 'date-fns/locale/pt-BR';
import React, { useCallback, useMemo } from 'react';
import styled, { css } from 'styled-components/native';

import twitterLogo from '../../assets/images/twitter.png';
import Row from '../common/Row';
import Space from '../common/Space';
import Text from '../common/Text';

const TweetView = styled.TouchableOpacity`
  border: 1px solid #5260dd;
  border-radius: 12px;
  padding: 15px 15px 5px;
  position: relative;
  margin-right: 32px;
`;

const Avatar = styled.Image`
  width: 64px;
  height: 64px;
  border-radius: 32px;
  position: absolute;
  top: -32px;
  right: -32px;
`;

const TwitterLogo = styled.Image`
  width: 16px;
`;

const tweetCss = css`
  max-width: 300px;
`;

const TweetCard = ({ tweet }) => {
  const navigation = useNavigation();

  const handleClick = useCallback(() => {
    navigation.navigate('GovernatorTweet', { id: tweet.id_str });
  }, [navigation, tweet]);

  const avatar = useMemo(() => {
    return tweet.user.profile_image_url_https.replace(
      '_normal.jpg',
      '_400x400.jpg',
    );
  }, [tweet]);

  const formattedDate = useMemo(() => {
    return format(
      new Date(tweet.created_at),
      "hh:mm aa '-' dd 'de' MMM 'de' yyyy",
      {
        locale: pt,
      },
    );
  }, [tweet]);

  const twitterFor = useMemo(() => {
    return tweet.source.split('>')[1].split('<')[0];
  }, [tweet]);

  return (
    <TweetView onPress={handleClick}>
      <Avatar
        source={{
          uri: avatar,
        }}
      />
      <Text color='#313131' size={16} numberOfLines={4} css={tweetCss}>
        &quot;{tweet.text}&quot;
      </Text>
      <Space height={40} />
      <Row align='center' justify='space-between'>
        <Text color='#606060' size={12}>
          {formattedDate} - {twitterFor}
        </Text>
        <TwitterLogo source={twitterLogo} />
      </Row>
    </TweetView>
  );
};

export default TweetCard;
