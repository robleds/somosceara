import React, { useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { WebView } from 'react-native-webview';

const Chat = () => {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && (
        <View
          style={{
            flex: 1,
            backgroundColor: '#fff',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <ActivityIndicator size='large' color='#52df9a' />
        </View>
      )}
      <WebView
        style={{ display: loading ? 'none' : 'flex' }}
        onLoad={() => setLoading(false)}
        source={{ uri: 'https://jesus-pi.now.sh/' }}
      />
    </>
  );
};

export default Chat;
