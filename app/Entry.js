import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { StatusBar, Text, View } from 'react-native';

import Chat from './views/Chat';
import Home from './views/Home';

const Tab = createMaterialTopTabNavigator();

const Soon = () => {
  return (
    <View>
      <Text>Em breve</Text>
    </View>
  );
};

const Entry = () => {
  return (
    <NavigationContainer>
      <StatusBar barStyle='light-content' backgroundColor='#1a73e8' />
      <Tab.Navigator
        tabBarOptions={{
          activeTintColor: '#fff',
          labelStyle: { fontSize: 12 },
          style: { backgroundColor: '#1a73e8' },
        }}>
        <Tab.Screen name='Todos' component={Home} />
        <Tab.Screen name='Em atendimento' component={Soon} />
        <Tab.Screen name='Favoritos' component={Soon} />
        <Tab.Screen name='Chat' component={Chat} />
      </Tab.Navigator>

      {/* <Stack.Navigator
        screenOptions={{
          headerTitleStyle: {
            color: '#fff',
            fontSize: 25,
            fontWeight: 'bold',
          },
          headerLeftContainerStyle: {
            marginLeft: 10,
          },
        }}>
        <Stack.Screen
          name='Chat'
          component={Chat}
          options={{
            headerTitle: 'Plantão Corona Vírus',
            headerLeft: () => <HeaderLeft />, //eslint-disable-line react/display-name
          }}
        />
      </Stack.Navigator> */}
    </NavigationContainer>
  );
};

export default Entry;
