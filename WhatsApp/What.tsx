import {
  View,
  Text,
  Image,
  TextInput,
  StyleSheet,
  FlatList,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import React, { useState } from 'react';
import { NavigationAction } from '@react-navigation/native';
import ImageAll from '../src/ImageAll';
import { SafeAreaView } from 'react-native-safe-area-context';

const elem = [
  {
    id: 1,
    image: ImageAll.lien3,
    name: 'Nesline',
  },
  {
    id: 2,
    image: ImageAll.lien6,
    name: 'Jordy',
  },
  {
    id: 3,
    image: ImageAll.lien4,
    name: 'AshLey',
  },
];

export default function Zap() {
  const [text, setText] = useState('');
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.Bigview}>
        <View style={{ flexDirection: 'row' }}>
          <View style={styles.dots}>
            <Icon name="dots-horizontal" size={24} color="black" />
          </View>
          <View
            style={{
              flex: 1,
              flexDirection: 'row',
              justifyContent: 'flex-end',
            }}
          >
            <View style={styles.dots}>
              <Icon name="camera" size={24} color="black" />
            </View>
            <View style={styles.plus}>
              <Icon name="plus" size={24} color="white" />
            </View>
          </View>
        </View>
        <View style={{ marginLeft: 15 }}>
          <Text style={{ fontSize: 35, fontWeight: '600' }}>Discussions</Text>
        </View>
        <View
          style={{
            flex: 1,
            flexDirection: 'row',
            justifyContent: 'center',
            margin: 10,
          }}
        >
          <Icon
            name="magnify"
            size={20}
            color="silver"
            style={{ position: 'absolute', zIndex: 1, left: 10, top: 5 }}
          />
          <TextInput
            placeholder="Demander a Meta AI ou rechercher"
            value={text}
            onChangeText={text => setText(text)}
            style={{
              width: 380,
              height: 30,
              backgroundColor: 'rgba(192,192,192,0.233)',
              paddingTop: 0,
              borderRadius: 10,
              paddingLeft: 35,
              textAlignVertical: 'center',
              paddingBottom: 2,
            }}
          />
        </View>
        <View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{}}
          >
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  Bigview: {
    flex: 1,
    backgroundColor: 'white',
  },
  dots: {
    margin: 15,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'silver',
    justifyContent: 'center',
    alignItems: 'center',
  },
  plus: {
    margin: 15,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'green',
    justifyContent: 'center',
    alignItems: 'center',
  },
  capsule: {
    borderRadius: 20,
    width: 60,
    height: 40,
    backgroundColor:'silver'
  },
});
