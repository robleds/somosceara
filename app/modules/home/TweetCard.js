import React from 'react';
import { View } from 'react-native';
import styled from 'styled-components/native';

import Space from '../common/Space';
import Text from '../common/Text';

const TweetView = styled.View`
  width: 100%;
  background: #eaeeed;
  border: 1px solid #5260dd;
  border-radius: 12px;
  padding: 25px 15px;
  position: relative;
`;

const TwitterPicture = styled.Image`
  width: 64px;
  height: 64px;
  border-radius: 32px;
  position: absolute;
  top: -40px;
  right: 5px;
`;

const TweetCard = ({ tweet }) => {
  const date = tweet[0].created_at.substring(4, 7).replace('Apr', 'Abr');
  const day = tweet[0].created_at.substring(7, 10);
  const hour = tweet[0].created_at.substring(11, 16);

  return (
    <TweetView>
      <TwitterPicture
        source={{
          uri:
            'https://pbs.twimg.com/profile_images/1242847625365393411/PSBtrs3V_400x400.jpg',
        }}
      />
      <View>
        <Text color='#313131' size={16}>
          {`"${tweet[0].text}"`}
        </Text>
        <Space height={20} />
        <Text color='#606060'>{`${day} de ${date} às ${hour}`}</Text>
      </View>
    </TweetView>
  );
};

export default TweetCard;
