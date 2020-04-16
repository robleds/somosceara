import React from 'react';
import { WebView } from 'react-native-webview';

const Chat = () => {
  return <WebView source={{ uri: 'https://49d0a1cc.ngrok.io' }} />;
  return (
    <WebView
      source={{
        html: `
          <html>
            <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
            <link
              rel="stylesheet"
              href="https://ilhacloud.com/pushwidget/pushwidget-full-ceara.css"
            />
            <body>
              <div id="webchat" />
              <script src="https://ilhacloud.com/ceara/full/index.js"></script>
              <script>
                function calculateMessageDelay(message) {
                  let delay = message.length * 30;
                  if (delay > 2 * 1000) delay = 3 * 1000;
                  if (delay < 400) delay = 1000;
                  return delay * 2;
                }
              
                WebChat.default.init({
                  selector: '#webchat',
                  initPayload: 'start',
                  channelUuid: 'f4ef120d-0b56-47f3-872d-dcdf73f6ee7d',
                  host: 'https://new.push.al',
                  socketUrl: 'https://socket.push.al',
                  title: 'Plantão Coronavírus',
                  showFullScreenButton: false,
                  showCloseButton: false,
                  embedded: true,
                  inputTextFieldHint: 'Escreva aqui...',
                  openLauncherImage: 'https://ilhacloud.com/assets/ceara/sig_ceara2.png',
                  profileAvatar: 'https://ilhacloud.com/assets/ceara/sig_ceara2.png',
                  customMessageDelay: calculateMessageDelay,
                  params: {
                    images: {
                      dims: {
                        width: 300,
                        height: 200,
                      },
                    },
                    storage: 'local',
                  },
                });
              </script>
            </body>
          </html>`,
      }}
    />
  );
};

export default Chat;
