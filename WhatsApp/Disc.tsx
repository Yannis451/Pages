import {
  FlatList,
  ScrollView,
  Text,
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import ImageAll from '../src/ImageAll';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  GestureHandlerRootView,
  Swipeable,
} from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { NavigationContainer } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { miniRoot } from './miniRoot';

type Props = {
  navigation: NativeStackNavigationProp<miniRoot, 'Disc'>;
};

const elem = [
  {
    id: 1,
    name: 'Nesline',
    image: ImageAll.lien4,
    message: 'Daccord',
    heure: '08:54',
  },
  {
    id: 2,
    name: 'Enzo',
    image: ImageAll.lien7,
    message: "Le PSG n'est rien",
    heure: '09:43',
  },
  {
    id: 3,
    name: 'Alan Smith',
    image: ImageAll.lien5,
    message: 'Yo g!',
    heure: '08:30',
  },

  {
    id: 4,
    name: 'Jordy',
    image: ImageAll.lien4,
    message: "Ah c'est le goat qu'il pense étre ",
    heure: '10:45',
  },
  {
    id:5,
    name:'Jordan',
    image:ImageAll.lien3,
    message:"Yo chef on dit quoi ?",
    heure:"hier",
  },
  {
    id:6,
    name:'Hugord',
    message:"Tu es avec moi hein ",
    heure:'hier',
    image:ImageAll.lien8,
  },
  {
    id:7,
    name:"Fresnel",
    image:ImageAll.lien9,
    message:"c'est chez Trésor gar j'ai pas recuperer",
    heure:'hier'

  },
  {
    id:8,
    name:'Merline',
    image:ImageAll.lien10,
    message:"Merline calme toi",
    heure:'hier'
  },
  {
    id:9,
    name:'Wilfried',
    image:ImageAll.lien11,
    message:"on se retrouve 14h",
    heure:'avant-hier',
  },
  {
    id:10,
    name:'Ashley',
    image:ImageAll.lien12,
    message:'Salut',
    heure:'01/07/2025',
  },
  {
    id:11,
    name:"Diana",
    image:ImageAll.lien13,
    message:'Hello',
   heure: '01/07/2025'
  },
  {
    id:12,
    name:'Joel',
    image:ImageAll.enfant,
    message:'Yo champion', 
  }
];
export default function Disc({navigation}:Props) {
  const YenderItem = ({ item }: { item: any }) => (
    <Swipeable
      renderLeftActions={renderLeftactions}
      renderRightActions={renderRightactions}
    >
      <TouchableOpacity style={styles.item} onPress={()=> navigation.navigate('chatscreen',{userName:item.name,userImage:item.image,})}>
        <Image source={item.image} style={styles.avatar}/>
        <View style={{ flex: 1 }}>
          <View
            style={{
              flex: 1,
              justifyContent: 'space-between',
              flexDirection: 'row',
            }}
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text style={{}}>{item.heure}</Text>
          </View>
          <Text>{item.message}</Text>
        </View>
      </TouchableOpacity>
    </Swipeable>
  );
  const renderLeftactions = () => (
    <View
      style={{
        flex: 1/2,
        flexDirection:'row'
      }}
    >
      <View style={{backgroundColor:"green", flex:1/2,justifyContent:'center'}}>
      <Icon name="message-badge-outline" size={24} color="white" />
      </View>
      <View style={{backgroundColor:"silver", flex:1/2,justifyContent:'center'}}>
      <Icon name="pin-outline" size={24} color="black" style={{transform:[{rotate:'45deg'}]}}/>
      </View>
    </View>
  );
  const renderRightactions = () => (
    <View
      style={{ flexDirection: 'row', flex: 1 / 2 }}
    >
      <View style={{ backgroundColor: 'green', flex: 1/2 ,justifyContent:'center', }}>
        <Icon name="dots-horizontal" size={24} color="white" />
      </View>
      <View style={{flex:1/2, backgroundColor:'silver',justifyContent:"center",}}>
        <Icon name="archive-outline" size={24} color="white"/>
      </View>
      )
    </View>
  );
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <SafeAreaView style={{ flex: 1 }}>
        <View>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <FlatList
              data={elem}
              keyExtractor={item => item.id.toString()}
              renderItem={({ item }) => <YenderItem item={item} />}
            />
          </GestureHandlerRootView>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomColor: 'silver',
    paddingHorizontal: 16,
    borderBottomWidth: 1,

  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#000',
  },
  time: {
    fontSize: 12,
    color: 'gray',
  },
});
