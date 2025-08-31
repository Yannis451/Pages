import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { NavigationContainer, useIsFocused } from '@react-navigation/native';
import { Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppelScreen from './Appel';
import ParamètreScreen from './Paramètre';
import ActuScreen from './Actuscreen';
import Disc from './Disc';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

export default function Navpscreen() {
  return (
    <View
      style={{ flex:1, justifyContent:"space-between" ,flexDirection:"row" }}
    >
      <NavigationContainer>
        <Tab.Navigator
          initialRouteName="Actus"
          screenOptions={{
            // swipeEnabled: true,
            // tabBarLabelStyle: { fontSize: 14, fontWeight: 'bold' },
             tabBarStyle: { backgroundColor: 'white' },
            //  tabBarIndicatorStyle: { backgroundColor: 'black' },
            tabBarActiveTintColor: 'black',
            tabBarInactiveTintColor: '#808080',
          }}
        >
          <Tab.Screen
            name="Actus"
            component={ActuScreen}
            options={{
              headerShown:false,
              tabBarIcon: ({ focused }) => (
                <View style={{}}>
                  <Icons
                    name="progress-upload"
                    size={24}
                    color={focused ? 'black' : '#808080'}
                  />
                </View>
              ),
              tabBarLabel: '',
            }}
          />

          <Tab.Screen
            name="Appel"
            component={AppelScreen}
            options={{
              headerShown:false,
              tabBarIcon: ({ focused }) => (
                <View style={{}}>
                  <Icons
                    name="phone"
                    size={24}
                    color={focused ? 'black' : '#808080'}
                  />
                </View>
              ),
              tabBarLabel: '',
            }}
          />

          <Tab.Screen
            name="Discussion"
            component={Disc}
            options={{
              headerShown:false,
              tabBarIcon: ({ focused }) => (
                <View style={{}}>
                  <Icons
                    name="message"
                    size={24}
                    color={focused ? 'black' : '#808080'}
                  />
                </View>
              ),
              tabBarLabel: '',
            }}
          />

          <Tab.Screen
            name="Paramètre"
            component={ParamètreScreen}
            options={{
              headerShown:false,
              tabBarIcon: ({ focused }) => (
                <View style={{}}>
                  <Icons
                    name="cog"
                    size={24}
                    color={focused ? 'black' : '#808080'}
                  />
                </View>
              ),
              tabBarLabel: '',
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </View>
  );
}
