import React, { useState } from 'react';
import { WebView } from 'react-native-webview';

import Loading from '../common/Loading';

const Chat = () => {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Loading />}
      <WebView
        style={{ display: loading ? 'none' : 'flex' }}
        onLoad={() => setLoading(false)}
        source={{ uri: 'https://jesus-pi.now.sh/' }}
      />
    </>
  );
};

export default Chat;
