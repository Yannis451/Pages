import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {
  SafeAreaFrameContext,
  SafeAreaView,
} from 'react-native-safe-area-context';
import ImageAll from '../src/ImageAll';
import {
  FlatList,
  GestureHandlerRootView,
  Swipeable,
} from 'react-native-gesture-handler';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
const elem = [
  {
    id: 1,
    image: ImageAll.lien3,
    name: 'Mourad Alan',
    message: '🤣🤣🤣🤣',
    heure: '01:28',
  },
  {
    id: 2,
    image: ImageAll.lien5,
    name: 'Josée',
    heure: 'hier',
    message:"salut"
  },
];
export default function Nonlu() {
  const YenderItem = ({ item }: { item: any }) => {
    return (
      <Swipeable
        renderLeftActions={Renderleftactions}
        renderRightActions={RenderRightactions}
      >
        <TouchableOpacity style={styles.item}>
          <Image source={item.image} style={styles.avatar} />
          <View style={{ flex:1 }}>
            <View style={{flexDirection:'row',justifyContent:'space-between',flex:1}}>
              <Text style={styles.name}>{item.name}</Text>
               <View style={{backgroundColor:'green',width:50,height:30,borderRadius:20,justifyContent:"center", alignItems:'center'}}>
              <Text style={{}}>{item.heure}</Text>
              </View>
            </View>
            <Text>{item.message}</Text>
          </View>
        </TouchableOpacity>
      </Swipeable>
    );
  };
  const Renderleftactions = () => (
    <View style={{ flexDirection: 'row', flex: 1 / 2 }}>
      <View style={{ flex: 1 / 2 ,backgroundColor:'green'}}>
        <Icon name="message-badge-outline" size={24} color="white" />
      </View>
      <View style={{ backgroundColor: 'silver', flex: 1 / 2,justifyContent:'center' }}>
        <Icon
          name="pin-outline"
          size={24}
          color="black"
          style={{ transform: [{ rotate: '45deg' }] }}
        />
      </View>
    </View>
  );
  const RenderRightactions = () => (
    <View style={{ flexDirection: 'row', flex: 1 / 2 }}>
      <View
        style={{
          backgroundColor: 'green',
          flex: 1 / 2,
          justifyContent: 'center',
        }}
      >
        <Icon name="dots-horizontal" size={24} color="white" />
      </View>
      <View
        style={{
          flex: 1 / 2,
          backgroundColor: 'silver',
          justifyContent: 'center',
        }}
      >
        <Icon name="archive-outline" size={24} color="white" />
      </View>
    </View>
  );
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <SafeAreaView>
        <View>
          <GestureHandlerRootView style={{flex:1}}>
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
