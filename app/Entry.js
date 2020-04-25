import BackgroundGeolocation from '@mauron85/react-native-background-geolocation';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React, { useEffect } from 'react';
import { StatusBar, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { PARTICIPATE } from './constants/storage';
import { GetStoreData } from './helpers/General';
import Chat from './modules/chat/Chat';
import GovernatorTweet from './modules/governatorTweet/GovernatorTweet';
import HealthyPath from './modules/healthyPath/HealthyPath';
import Home from './modules/home/Home';
import UPAs from './modules/UPAs/UPAs';
import BackgroundTaskServices from './services/BackgroundTaskService';
import LocationServices from './services/LocationService';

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

      if (isActivateFromStorage === 'true') {
        await runServices();
      }
    };
    loadIsActiveFromStorage();
  }, []);

  return (
    <NavigationContainer>
      <StatusBar barStyle='dark-content' backgroundColor='#E9EDEB' />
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
            headerTitle: 'Atendimento Online 24h',
            headerLeft: () => <HeaderLeft />, //eslint-disable-line react/display-name
          }}
        />
        <Stack.Screen
          name='UPAs'
          component={UPAs}
          options={{
            headerTitle: 'Unidades de Saúde',
            headerLeft: () => <HeaderLeft />, //eslint-disable-line react/display-name
          }}
        />
        <Stack.Screen
          name='HealthyPath'
          component={HealthyPath}
          options={{
            headerTitle: 'Caminho Saudável',
            headerLeft: () => <HeaderLeft />, //eslint-disable-line react/display-name
          }}
        />
        <Stack.Screen
          name='GovernatorTweet'
          component={GovernatorTweet}
          options={{
            headerTitle: 'Tweet do governador',
            headerLeft: () => <HeaderLeft />, //eslint-disable-line react/display-name
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Entry;
