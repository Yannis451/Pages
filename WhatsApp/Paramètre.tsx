import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import React, { useState } from 'react';
import ImageAll from '../src/ImageAll';

const elem=[{
    id:1,
    name:'Listes',
    image:'card-account-details-outline',
  },
  {
    id:2,
    name:'Messages de diffusion',
    image:'bullhorn-outline',
  },
  {
    id:3,
    name:"Important",
    image:"star",
  },
  {
    id:4,
    name:"Appareil connectés",
    image:'hat-fedora'
  }
]

export default function ParamètreScreen() {
  const [search, Setsearch] = useState('');

  const YenderItem=({item}:{item:any})=>{
    return(
      <TouchableOpacity style={{flexDirection:'row', marginBottom:20 }}>
        <View style={{flexDirection:'row',gap:10}}>
          <Icons name={item.image} size={24} color='black'/>
        
        <Text>{item.name}</Text>
        </View>
        <View style={{flex:1,flexDirection:'row',justifyContent:'flex-end'}}>
          <Icons name='chevron-right' size={24} color='black'/>
        </View>
      </TouchableOpacity>
    )
  } 
  const separateur=()=>{
    return(
      <View style={{width:'85%',height:1,backgroundColor:'silver',marginBottom:10}}/>
    )
    
  }
  
  return (
    <ScrollView>
    <SafeAreaView style={{ backgroundColor: '#F2F2F2', flex:1}}>
      <View style={{ marginTop: 20, marginLeft: 15, gap: 10 }}>
        <Text style={{ fontSize: 30, fontWeight: '600' }}>Paramètres</Text>
        <View>
          <Icons
            name="magnify"
            size={24}
            color="silver"
            style={{ position: 'absolute', zIndex: 1, top: 5, left: 10 }}
          />
          <TextInput
            placeholder="Rechercher"
            value={search}
            onChangeText={text => Setsearch(text)}
            style={styles.Textinput}
          />
        </View>
        <View style={styles.container1}>
          <View style={{ flexDirection: 'row', flex: 1 }}>
            <View
              style={{
                marginHorizontal: 10,
                marginVertical: 10,
                flexDirection: 'row',
                flex: 1,
              }}
            >
              <Image
                source={ImageAll.lien15}
                style={{ width: 50, height: 50, borderRadius: 25 }}
              />
              <View style={{ left: 20 }}>
                <Text style={{ fontSize: 20, fontWeight: '500' }}>Yannis</Text>
                <Text>Le temps est menacant...</Text>
              </View>
            </View>
            <View style={{backgroundColor:"silver",width:40,height:40,borderRadius:20,marginRight:10,top:10,justifyContent:"center",alignItems:'center'}}>
              
                <Icons name="qrcode" size={30} color="black" />
              
            </View>
          </View>
          <View style={{width:'100%',height:1,backgroundColor:'silver',bottom:30}}/>
          <View style={{marginLeft:20,bottom:10,flexDirection:'row',gap:15}}>
            <Icons name='account-circle' size={24} color='black'/>
            <Text style={{fontSize:16,fontWeight:'600'}}>Avatar</Text>
            <View style={{flexDirection:'row',justifyContent:'flex-end',flex:1}}>
              <Icons name='chevron-right' size={24} color='black'/>
            </View>
          </View>
        </View>
      </View>
      <View style={styles.container2}>
        <FlatList
        data={elem}
        keyExtractor={(item)=>item.id.toString()}
        renderItem={({item})=> <YenderItem item={item}/>}
        ItemSeparatorComponent={separateur}/>
      </View>
    </SafeAreaView>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  Textinput: {
    backgroundColor: 'rgba(192,192,192,0.233)',
    borderRadius: 10,
    width: 380,
    height: 40,
    textAlignVertical: 'center',
    marginLeft: 0,
    justifyContent: 'center',
    paddingTop: 1,
    paddingBottom: 2,
    alignItems: 'center',
    paddingLeft: 40,
  },
  container1: {
    backgroundColor: 'white',
    borderRadius: 10,
    width: 380,
    height: 150,
  },
  container2: {
    backgroundColor: 'white',
    borderRadius: 10,
    width: 380,
    height: 200,
    marginTop:10,
    marginLeft:15,
    paddingLeft:15,
    paddingTop:5 ,

  },
});
