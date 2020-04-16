import 'react-native-get-random-values';

import React, { useEffect } from 'react';
import { MenuProvider } from 'react-native-popup-menu';
import SplashScreen from 'react-native-splash-screen';

import Entry from './app/Entry';

const App = () => {
  useEffect(() => {
    SplashScreen.hide();
  }, []);

  return (
    <MenuProvider>
      <Entry />
    </MenuProvider>
  );
};

export default App;
