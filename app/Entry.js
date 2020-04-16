import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import { StatusBar, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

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

const Entry = () => {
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
