import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import ImageAll from '../src/ImageAll';
import React, { useState } from 'react';
import { SearchBar } from 'react-native-screens';
import { FlatList } from 'react-native';

const elem = [
  {
    id: 1,
    name: 'Raoul',
    image: ImageAll.lien10,
    ap: 'Entrant',
    jour: 'hier',
  },
  {
    id: 2,
    name: 'Marlyse',
    image: ImageAll.lien5,
    ap: 'Entrant',
    jour: 'hier',
  },
  {
    id: 3,
    name: 'Johnson',
    image: ImageAll.lien12,
    ap: 'Entrant',
    jour: 'hier',
  },
  {
    id: 4,
    name: 'Peter',
    image: ImageAll.lien7,
    ap: 'Entrant',
    jour: 'hier',
  },
  {
    id: 5,
    name: 'Fresnel',
    image: ImageAll.lien6,
    ap: 'Entrant',
    jour: 'hier',
  },
  {
    id: 6,
    name: 'Junior',
    image: ImageAll.lien8,
    ap: 'Entrant',
    jour: 'hier',
  },
];

export default function AppelScreen() {
  const [search, Setsearch] = useState('');
  const filteredData = elem.filter((item) =>
  item.name.toLowerCase().includes(search.toLowerCase())
);

  const YenderItem = ({ item }: { item: any }) => {
    return (
      <TouchableOpacity style={{ flexDirection: 'row',gap:10,marginBottom:20}}>
        <View style={{marginLeft:0,}}>
          <Image source={item.image} style={{width:50,height:50,borderRadius:25}}/>
        </View>
        <View style={{}}>
          <Text style={{fontSize:20,fontWeight:'400'}}>{item.name}</Text>
          <Text>{item.ap}</Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent:'flex-end',
              flex:1
            }}
          >
            <Text>{item.jour}</Text>
            <TouchableOpacity>
            <Icons name="information-outline" size={24} color="black" />
            </TouchableOpacity>
          </View>
        
      </TouchableOpacity>
    );
  };
  const separateur = () => {
    return (
      <View
        style={{ marginLeft: 50, marginBottom: 10, height: 1, width: 390, backgroundColor:'silver' }}
      />
    );
  };
  return (
    <ScrollView showsHorizontalScrollIndicator={false}>
    <SafeAreaView style={{}}>
      <View style={styles.container1}>
        <View style={styles.dots}>
          <Icons name="dots-horizontal" size={24} color="black" />
        </View>
        <View style={styles.plus}>
          <Icons name="plus" size={24} color="white" />
        </View>
      </View>
      <View style={{ marginTop: 40, marginLeft: 15, gap: 10 }}>
        <Text style={{ fontSize: 40, fontWeight: 600 }}>Appels</Text>
        <Icons
          name="magnify"
          size={24}
          color="silver"
          style={{ position: 'absolute', zIndex: 1, left: 10, top: 70 }}
        />
        <TextInput
          placeholder="Rechercher"
          value={search}
          onChangeText={search => Setsearch(search)}
          style={styles.Textinput}
        />
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 30,
          marginHorizontal: 15,
        }}
      >
        <Text style={{ fontSize: 20, fontWeight: '600' }}>Favoris</Text>
        <View style={styles.Favplus}>
          <Text style={{ fontWeight: '600' }}>Plus</Text>
        </View>
      </View>
      <View style={{flexDirection:"row", marginHorizontal:15,marginTop:5,alignItems:'center'}}>
      <View style={{flexDirection:'row',gap:15,alignItems:'center'}}>
        <Image source={ImageAll.lien13} style={{width:50,height:50,borderRadius:25}}/>
        <Text style={{fontWeight:'400'}}>Cylthia</Text>
      </View>
      <View style={{flex:1,flexDirection:'row',justifyContent:'flex-end',gap:10}}>
        <Icons name='phone-outline' size={24} color="black"/>
        <Icons name='video-outline' size={24} color="black"/>
      </View>
      </View>
      <View style={{marginLeft:15,marginTop:20,gap:10}}>
        <Text style={{fontWeight:'600',fontSize:20}}>Récents</Text>
            <FlatList
            data={filteredData}
            keyExtractor={(item)=>item.id.toString()}
            renderItem={({item})=>(<YenderItem item={item}/>)}
            ItemSeparatorComponent={separateur}
            ListEmptyComponent={
    <Text style={{ textAlign: 'center', marginTop: 10, color: 'gray' }}>Aucun résultat</Text>}
      />
      </View>

    </SafeAreaView>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container1: {
    flex: 1,
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginHorizontal: 15,
    marginTop: 15,
  },
  dots: {
    backgroundColor: 'silver',
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plus: {
    backgroundColor: 'green',
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  Textinput: {
    backgroundColor: 'rgba(192,192,192,0.233)',
    borderRadius: 10,
    width: 380,
    height: 40,
    textAlignVertical: 'center',
    justifyContent: 'center',
    paddingTop: 1,
    paddingBottom: 2,
    alignItems: 'center',
    paddingLeft: 40,
  },
  Favplus: {
    backgroundColor: 'rgba(192,192,192,0.233)',
    borderRadius: 15,
    width: 50,
    height: 30,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
