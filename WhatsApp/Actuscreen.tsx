import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ImageAll from '../src/ImageAll';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useState } from 'react';
import { ScrollView } from 'react-native';
import { TouchableOpacity } from "react-native";
import { NavigationAction } from '@react-navigation/native';
import { Routename } from './Routename';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type ActuscreenNavigationProp = NativeStackNavigationProp<Routename, 'Actus'>;
type Props = {
  navigation: ActuscreenNavigationProp;
};


const elem = [
  {
    id: 1,
    name: 'Ingénieur Staticien Eco...',
    heure: '17:50',
    message: "Fin de l'épreuve de calcul numérique",
    image: ImageAll.lien11
  },
  {
    id: 2,
    name: 'CEPHARM-UDs:Club Des...',
    heure: '19h:50',
    message: 'GRANDE CAMPAGNE DE SANTE COMMUNAUTAIRE-2e P...',
    image:ImageAll.enfant
  },
  {
    id: 3,
    name: 'Paris saint-Germain',
    message:"Démission de Luis Enriqué",
    image:ImageAll.lien14
    },
  {
    id: 4,
    name: 'Cameroun Desk',
    message:"Le BAC",
    image:ImageAll.lien13
    },
  {
    id: 5,
    name: 'MATHS 237',
    message:"Exercice du jour",
    image:ImageAll.lien2
    }
];
const separateur=()=>{
    return(
        <View style={{width:'85%', height:1, backgroundColor:"silver", alignSelf:'flex-end',marginLeft:75,marginBottom:10}}/>
    )
}

export default function ActuScreen({navigation}:Props) {
  const [search, setSearch] = useState('');
  const YenderItem=({item}:{item:any})=>( 
    <TouchableOpacity style={{flexDirection:'row',}}>
      <View style={{marginBottom:20,marginLeft:10}}>
        <Image source={item.image}  style={{width:80,height:80,borderRadius:40,}} />
        </View>
        <View style={{margin:20}}>
            <Text style={{fontSize:20,fontWeight:'600'}}>{item.name}</Text>
            <Text>{item.message}</Text>
        </View>
    </TouchableOpacity>
  )
  return (
    <ScrollView showsHorizontalScrollIndicator={false}>
    <SafeAreaView>
      <View style={{ paddingLeft: 10, paddingTop: 20, gap: 15 }}>
        <View
          style={{
            backgroundColor: 'silver',
            width: 30,
            height: 30,
            borderRadius: 15,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="dots-horizontal" size={24} color="black" />
        </View>
        <Text style={{ fontWeight: '600', fontSize: 30 }}>Actus</Text>
      </View>
      <View>
        <Icon
          name="magnify"
          size={24}
          color="silver"
          style={{ position: 'absolute', zIndex: 1, left: 15, top: 10 }}
        />
        <TextInput
          placeholder="Rechercher"
          value={search}
          onChangeText={search => setSearch(search)}
          style={styles.TextInput}
        />
      </View>
      <View
        style={{
          flexDirection: 'row',
          marginTop: 30,
          marginBottom: 20,
          left: 10,
        }}
      >
        <Text style={{ fontSize: 20, fontWeight: '500' }}>Statut</Text>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-end',
            flex: 1,
            gap: 10,
            right: 20,
          }}
        >
          <View style={styles.cercle}>
            <Icon name="camera-plus" size={20} color="black" />
          </View>
          <View style={styles.cercle}>
            <Icon name="pencil" size={20} color="black" />
          </View>
        </View>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={{ gap: 10, flexDirection: 'row', flex: 1 }}>
          <View style={styles.statutform}>
            <View style={{ left: 40, top: 30 }}>
              <View style={styles.addstat}>
                <Icon name="plus" size={20} color="white" />
              </View>
            </View>
            <View style={styles.cercleim}>
              <Image source={ImageAll.enfant} style={styles.statutim} />
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{ fontSize: 20, color: 'white' }}>Salut ici</Text>
            </View>
          </View>
          <View style={styles.statutform}>
            <View style={{ left: 40, top: 30 }}>
              <View style={styles.addstat}>
                <Icon name="plus" size={20} color="white" />
              </View>
            </View>
            <View style={styles.cercleim}>
              <Image source={ImageAll.enfant} style={styles.statutim} />
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{ fontSize: 20, color: 'white' }}>Salut ici</Text>
            </View>
          </View>
          <View style={styles.statutform}>
            <View style={{ left: 40, top: 30 }}>
              <View style={styles.addstat}>
                <Icon name="plus" size={20} color="white" />
              </View>
            </View>
            <View style={styles.cercleim}>
              <Image source={ImageAll.enfant} style={styles.statutim} />
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{ fontSize: 20, color: 'white' }}>Salut ici</Text>
            </View>
          </View>
          <View style={styles.statutform}>
            <View style={{ left: 40, top: 30 }}>
              <View style={styles.addstat}>
                <Icon name="plus" size={20} color="white" />
              </View>
            </View>
            <View style={styles.cercleim}>
              <Image source={ImageAll.enfant} style={styles.statutim} />
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{ fontSize: 20, color: 'white' }}>Salut ici</Text>
            </View>
          </View>
          <View style={styles.statutform}>
            <View style={{ left: 40, top: 30 }}>
              <View style={styles.addstat}>
                <Icon name="plus" size={20} color="white" />
              </View>
            </View>
            <View style={styles.cercleim}>
              <Image source={ImageAll.enfant} style={styles.statutim} />
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{ fontSize: 20, color: 'white' }}>Salut ici</Text>
            </View>
          </View>
          <View style={styles.statutform}>
            <View style={{ left: 40, top: 30 }}>
              <View style={styles.addstat}>
                <Icon name="plus" size={20} color="white" />
              </View>
            </View>
            <View style={styles.cercleim}>
              <Image source={ImageAll.enfant} style={styles.statutim} />
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{ fontSize: 20, color: 'white' }}>Salut ici</Text>
            </View>
          </View>
          <View style={styles.statutform}>
            <View style={{ left: 40, top: 30 }}>
              <View style={styles.addstat}>
                <Icon name="plus" size={20} color="white" />
              </View>
            </View>
            <View style={styles.cercleim}>
              <Image source={ImageAll.enfant} style={styles.statutim} />
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{ fontSize: 20, color: 'white' }}>Salut ici</Text>
            </View>
          </View>
          <View style={styles.statutform}>
            <View style={{ left: 40, top: 30 }}>
              <View style={styles.addstat}>
                <Icon name="plus" size={20} color="white" />
              </View>
            </View>
            <View style={styles.cercleim}>
              <Image source={ImageAll.enfant} style={styles.statutim} />
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{ fontSize: 20, color: 'white' }}>Salut ici</Text>
            </View>
          </View>
          <View style={styles.statutform}>
            <View style={{ left: 40, top: 30 }}>
              <View style={styles.addstat}>
                <Icon name="plus" size={20} color="white" />
              </View>
            </View>
            <View style={styles.cercleim}>
              <Image source={ImageAll.enfant} style={styles.statutim} />
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{ fontSize: 20, color: 'white' }}>Salut ici</Text>
            </View>
          </View>
          <View style={styles.statutform}>
            <View style={{ left: 40, top: 30 }}>
              <View style={styles.addstat}>
                <Icon name="plus" size={20} color="white" />
              </View>
            </View>
            <View style={styles.cercleim}>
              <Image source={ImageAll.enfant} style={styles.statutim} />
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{ fontSize: 20, color: 'white' }}>Salut ici</Text>
            </View>
          </View>
          <View style={styles.statutform}>
            <View style={{ left: 40, top: 30 }}>
              <View style={styles.addstat}>
                <Icon name="plus" size={20} color="white" />
              </View>
            </View>
            <View style={styles.cercleim}>
              <Image source={ImageAll.enfant} style={styles.statutim} />
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{ fontSize: 20, color: 'white' }}>Salut ici</Text>
            </View>
          </View>
        </View>
      </ScrollView>
      <View style={{ marginTop: 40, marginLeft: 15, flexDirection: 'row',marginBottom:20}}>
        <Text style={{ fontWeight: '500', fontSize: 20 }}>Chaines</Text>
        <View style={{ flexDirection:'row',justifyContent: 'flex-end',flex:1 ,right:15}}>
          <View
            style={{
              backgroundColor: 'silver',
              width: 100,
              height: 30,
              borderRadius: 20,
              justifyContent:"center",
              alignItems:'center'
            }}
          >
            <TouchableOpacity>
            <Text style={{ fontSize: 20 ,fontWeight:'400'}}>Découvrir</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <FlatList
      data={elem}
      keyExtractor={item=>item.id.toString()}
      renderItem={({item}:{item: any})=> (<YenderItem item={item}/>)
      }
      ItemSeparatorComponent={separateur}/>

    </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  TextInput: {
    backgroundColor: 'rgba(192,192,192,0.233)',
    borderRadius: 10,
    width: 390,
    height: 40,
    textAlignVertical: 'center',
    marginLeft: 10,
    justifyContent: 'center',
    paddingTop: 1,
    paddingBottom: 2,
    alignItems: 'center',
    paddingLeft: 40,
  },
  cercle: {
    backgroundColor: 'rgba(192,192,192,0.233)',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statutform: {
    backgroundColor: 'blue',
    height: 160,
    width: 95,
    borderRadius: 20,
    left: 10,
  },
  statutim: {
    height: 40,
    width: 40,
    borderRadius: 20,
  },
  addstat: {
    height: 20,
    width: 20,
    borderRadius: 10,
    backgroundColor: 'green',
    position: 'absolute',
    zIndex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cercleim: {
    height: 50,
    width: 50,
    borderRadius: 25,
    left: 10,
    borderWidth: 3,
    borderColor: 'silver',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 1,
    marginTop: 4,
  },
});
