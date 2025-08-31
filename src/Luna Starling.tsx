import {
  View,
  StyleSheet,
  Image,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import ImageAll from './ImageAll';
import { NavigationContainer } from '@react-navigation/native';
import { NativeStackNavigatorProps } from '@react-navigation/native-stack';
import { NavigationAction } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { Chemin } from './parcours';

type LunaScreenNavigationProp = NativeStackNavigationProp<Chemin, 'Luna'>;

type Props = {
  navigation: LunaScreenNavigationProp;
};

export default function Luna({ navigation }: Props) {
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.contscr}>
      <SafeAreaView style={{marginTop:20}}>
        
        <View
          style={{
            flexDirection: 'row',
            bottom: 25,
            justifyContent: 'space-between',
          }}
        >
          <View
            style={{ flexDirection: 'row', alignItems: 'center', left: 20 }}
          >
           
              <Icon name="view-grid" size={30} color="#2F221A " />
            <Text style={{ fontWeight: '600' }}>167</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
             <TouchableOpacity
              onPressIn={() => navigation.navigate('Zoom')}
            >
            <Icon name="video-outline" size={30} color="#808080" />
            </TouchableOpacity>
            <Text style={{ fontWeight: '400' }}>79</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Icon name="filmstrip-box-multiple" size={30} color="#808080" />
            <Text style={{ fontWeight: '400' }}>38</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Icon name="bookmark-outline" size={30} color="#808080" />
            <Text style={{ fontWeight: '400' }}>445</Text>
          </View>
        </View>
        <View style={{ alignItems: 'center' }}>
          <Image source={ImageAll.enfant} style={styles.containerim} />
        </View>
        <View style={{ alignItems: 'center', marginTop: 10 }}>
          <Image source={ImageAll.lien5} style={styles.containerim} />
        </View>
      </SafeAreaView>
    </ScrollView>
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
  containerim: {
    width: 395,
    height: 420,
    borderRadius: 20,
  },
  contscr: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
});
