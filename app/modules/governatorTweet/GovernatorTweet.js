import { useRoute } from '@react-navigation/native';
import React, { useState } from 'react';
import { WebView } from 'react-native-webview';

import Loading from '../common/Loading';

const GovernatorTweet = () => {
  const [loading, setLoading] = useState(true);
  const route = useRoute();

  return (
    <>
      {loading && <Loading />}
      <WebView
        style={{ display: loading ? 'none' : 'flex' }}
        onLoad={() => setLoading(false)}
        source={{
          uri: `https://twitter.com/CamiloSantanaCE/status/${route.params.id}`,
        }}
      />
    </>
  );
};

export default GovernatorTweet;
