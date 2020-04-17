import BackgroundGeolocation from '@mauron85/react-native-background-geolocation';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React, { useEffect } from 'react';
import { StatusBar, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { PARTICIPATE } from './constants/storage';
import { GetStoreData } from './helpers/General';
import BackgroundTaskServices from './services/BackgroundTaskService';
import LocationServices from './services/LocationService';
import Chat from './views/Chat';
import Home from './views/Home';
import SafePaths from './views/SafePaths';

const Tab = createMaterialTopTabNavigator();
const Stack = createStackNavigator();

const Soon = () => {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Em breve</Text>
    </View>
  );
};

const HeaderLeft = () => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity onPress={() => navigation.goBack()}>
      <Icon name='chevron-left' size={30} color='#fff' />
    </TouchableOpacity>
  );
};

const App = () => {
  return (
    <Tab.Navigator
      tabBarOptions={{
        activeTintColor: '#fff',
        labelStyle: { fontSize: 12 },
        style: { backgroundColor: '#1a73e8' },
      }}>
      <Tab.Screen name='Serviços' component={Home} />
      <Tab.Screen name='Em atendimento' component={Soon} />
      <Tab.Screen name='Favoritos' component={Soon} />
    </Tab.Navigator>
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
      <StatusBar barStyle='light-content' backgroundColor='#1a73e8' />
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1a73e8',
          },
          headerTitleStyle: {
            color: '#fff',
          },
          headerLeftContainerStyle: {
            marginLeft: 10,
          },
        }}>
        <Stack.Screen
          name='App'
          component={App}
          options={{ headerShown: false, animationEnabled: false }}
        />
        <Stack.Screen
          name='Chat'
          component={Chat}
          options={{
            headerTitle: 'Plantão Corona Vírus - Chat',
            headerLeft: () => <HeaderLeft />, //eslint-disable-line react/display-name
          }}
        />
        <Stack.Screen
          name='SafePaths'
          component={SafePaths}
          options={{
            headerTitle: 'Ceará Caminhos Seguros',
            headerLeft: () => <HeaderLeft />, //eslint-disable-line react/display-name
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Entry;
