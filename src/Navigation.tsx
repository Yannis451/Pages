import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { NavigationContainer } from '@react-navigation/native';
import Luna from './Luna Starling';
import InterY from './Zoom';
import Inter from './Interface';
import * as React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { Image, StyleSheet, Text, View } from 'react-native';
import ImageAll from './ImageAll';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Glim from './Home';
import Lienprofil from './Lienprofil';

const Stack = createNativeStackNavigator();
const Tab = createMaterialTopTabNavigator();
export default function Nav() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor:'white' }}>
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row' }}>
          <View style={styles.containerback}>
            <View>
              <Icon name="chevron-left" size={30} color="black" />
            </View>
          </View>
          <View style={{ marginLeft: 15, top: 25 }}>
            <Image source={ImageAll.lien4} style={styles.containerLuna} />
          </View>
          <View style={{ margin: 10, top: 15 }}>
            <Text style={styles.containerTextN}>Luna Starling</Text>
            <Text>@luna_star</Text>
          </View>
          <View style={styles.containerfollow}>
            <Text style={{ color: 'white' }}>Follow</Text>
          </View>
        </View>
        <View style={{ margin: 20, right: 30, padding: 20 }}>
          <Text style={{ fontWeight: '400' }}>
            Creative wizard at DreamWorks | Love{'\n'}of digital art and
            immersive storytelling.
          </Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 2, left: 15, bottom: 20 }}>
          <Icon name="link-variant" size={24} color="#7E7E7E" />
          <Text style={{}}>linkedin.com/lin/lunastar</Text>
        </View>
        <View style={styles.underline} />
        <View>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Image source={ImageAll.lien5} style={styles.containerimg} />
            </View>
            <View style={{ right: 10 }}>
              <Image source={ImageAll.enfant} style={styles.containerimg} />
            </View>
            <View style={{ right: 15 }}>
              <Image source={ImageAll.lien3} style={styles.containerimg} />
              <View
                style={{ left: 55, bottom: 10, flexDirection: 'row', gap: 5 }}
              >
                <Text style={{ fontWeight: '600' }}>12K</Text>
                <Text>followers</Text>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'flex-end',
                  left: 150,
                  bottom: 75,
                }}
              >
                <Image
                  source={{ uri: ImageAll.lien2 }}
                  style={styles.containerimg}
                />
                <View style={{ right: 10 }}>
                  <Image source={ImageAll.lien3} style={styles.containerimg} />
                </View>
                <View style={{ right: 15 }}>
                  <Image source={ImageAll.lien5} style={styles.containerimg} />
                  <View
                    style={{
                      flexDirection: 'row',
                      left: 55,
                      bottom: 10,
                      gap: 5,
                    }}
                  >
                    <Text style={{ fontWeight: '600' }}>156</Text>
                    <Text>following</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
        <View style={{ flex: 1, paddingTop: 30, justifyContent:'space-between', flexDirection:"row",}}>
          <NavigationContainer>
            <Tab.Navigator
            initialRouteName=''
              screenOptions={{
                // swipeEnabled: true,
                // tabBarLabelStyle: { fontSize: 14, fontWeight: 'bold' },
                tabBarStyle: { backgroundColor: 'white' },
                 tabBarIndicatorStyle: { backgroundColor: 'black' },
                tabBarActiveTintColor: 'black',
                tabBarInactiveTintColor: "#808080",
              }}
            >
              <Tab.Screen name='Acceuil' component={Luna} options={{tabBarIcon:({focused})=>(<View style={{flexDirection:"row",alignItems:"center"}}><Icon name='view-grid' size={24} color={focused?'black':'#808080'}/><Text>167</Text></View>),tabBarLabel:"", }}/>
              <Tab.Screen name="Zoom" component={InterY} options={{tabBarIcon:({ focused })=> (<View style={{flexDirection:"row",alignItems:"center"}}><Icon name="video-outline" size={24} color={ focused ?'black':'#808080'}/><Text>79</Text></View>),tabBarLabel:""}} />
              <Tab.Screen name='New' component={Glim} options={{tabBarIcon:({focused})=><View style={{flexDirection:"row",alignItems:"center"}}> <Icon name="filmstrip-box-multiple" size={24} color= {focused?'black':"#808080"}/><Text>38</Text></View>,tabBarLabel:""}}/>
              <Tab.Screen name='Enregistrer' component={Lienprofil} options={{tabBarIcon:({focused})=> <View style={{flexDirection:"row",alignItems:"center"}}><Icon name="bookmark-outline" size={30} color={focused?'black':'#808080'} /><Text>445</Text></View>,tabBarLabel:""}}/>
            </Tab.Navigator>
          </NavigationContainer>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  containerback: {
    borderRadius: 40,
    height: 65,
    width: 40,
    backgroundColor: '#D3D0CD',
    justifyContent: 'center',
    alignItems: 'center',
    top: 30,
    left: 10,
  },
  containerimg: {
    borderRadius: 40,
    height: 55,
    width: 35,
    backgroundColor: '#D3D0CD',
    top: 30,
    left: 10,
  },
  containerLuna: {
    borderRadius: 40,
    height: 70,
    width: 45,
  },
  containerfollow: {
    borderRadius: 40,
    height: 40,
    width: 80,
    backgroundColor: '#2F221A',
    margin: 20,
    top: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerTextN: {
    fontSize: 30,
    fontWeight: '500',
  },
  underline: {
    height: 2,
    backgroundColor: 'black',
    width: '40%',
    marginTop: 4,
    left: 30,
    bottom: 30,
  },
});
