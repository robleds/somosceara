import BackgroundGeolocation from '@mauron85/react-native-background-geolocation';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React, { useEffect } from 'react';
import { StatusBar, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { PARTICIPATE } from './constants/storage';
import { GetStoreData } from './helpers/General';
import BackgroundTaskServices from './services/BackgroundTaskService';
import LocationServices from './services/LocationService';
import Chat from './views/Chat';
import Home from './views/Home';
import SafePaths from './views/SafePaths';

const Stack = createStackNavigator();

const HeaderLeft = () => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity onPress={() => navigation.goBack()}>
      <Icon name='chevron-left' size={30} color='#313131' />
    </TouchableOpacity>
  );
};

const runServices = async () => {
  BackgroundGeolocation.checkStatus(
    async ({ authorization, locationServicesEnabled, isRunning }) => {
      if (!locationServicesEnabled && isRunning) {
        LocationServices.stop();
        BackgroundTaskServices.stop();
        return;
      }

      if (authorization === BackgroundGeolocation.AUTHORIZED) {
        LocationServices.start();
        BackgroundTaskServices.start();
      } else if (
        authorization === BackgroundGeolocation.NOT_AUTHORIZED &&
        isRunning
      ) {
        LocationServices.stop();
        // Turn off bluetooth for v1
        //BroadcastingServices.stop(this.props.navigation);
        BackgroundTaskServices.stop();
      }
    },
  );
};

const Entry = () => {
  useEffect(() => {
    const loadIsActiveFromStorage = async () => {
      const isActivateFromStorage = await GetStoreData(PARTICIPATE);
      if (isActivateFromStorage) {
        await runServices();
      }
    };
    loadIsActiveFromStorage();
  }, []);

  return (
    <NavigationContainer>
      <StatusBar barStyle='dark-content' backgroundColor='#fff' />
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerTitleStyle: {
            color: '#313131',
            fontWeight: 'bold',
            fontSize: 25,
            fontFamily: 'Nunito',
          },
          headerLeftContainerStyle: {
            marginLeft: 10,
          },
        }}>
        <Stack.Screen
          name='Home'
          component={Home}
          options={{ headerShown: false, animationEnabled: false }}
        />
        <Stack.Screen
          name='Chat'
          component={Chat}
          options={{
            headerTitle: 'Atendimento de Saúde',
            headerLeft: () => <HeaderLeft />, //eslint-disable-line react/display-name
          }}
        />
        <Stack.Screen
          name='SafePaths'
          component={SafePaths}
          options={{
            headerTitle: 'Caminho saudável',
            headerLeft: () => <HeaderLeft />, //eslint-disable-line react/display-name
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Entry;
