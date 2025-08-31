import { View, Text, Image, StyleSheet } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import ImageAll from './ImageAll';
import { BlurView } from '@react-native-community/blur';
import { ScrollView } from 'react-native';

export default function Glim() {
  return (
    <ScrollView>
    <SafeAreaView>
      <View style={{ flexDirection: 'row' }}>
        <View style={styles.conataineradd}>
          <View style={[styles.Circle, { backgroundColor: 'white' }]}>
            <Icon name="plus" size={30} color="black" />
          </View>
          <View style={{ left: 18 }}>
            <Text>luna</Text>cl
          </View>
        </View>
        <View style={styles.imag}>
          <View>
            <Image source={ImageAll.lien6} style={styles.imagL} />
          </View>
        </View>
        <View style={styles.imag}>
          <View>
            <Image source={ImageAll.enfant} style={styles.imagL} />
          </View>
        </View>
        <View style={styles.imag}>
          <View>
            <Image source={ImageAll.lien3} style={styles.imagL} />
          </View>
        </View>
        <View style={styles.imag}>
          <View>
            <Image source={ImageAll.lien4} style={styles.imagL} />
          </View>
        </View>
        <View style={styles.imag}>
          <View>
            <Image source={ImageAll.lien5} style={styles.imagL} />
          </View>
        </View>
        <View style={styles.imag}>
          <View>
            <Image source={{ uri: ImageAll.lien2 }} style={styles.imagL} />
          </View>
        </View>
      </View>
      <View style={styles.container2}>
        <Text>roxy_me</Text>
        <Text>sam_2y</Text>
        <Text>tham28</Text>
        <Text>clayclare</Text>
        <Text>patyo</Text>
        <Text>samy</Text>
      </View>
      <View style={styles.container3}>
        <View>
          <Image source={{ uri: ImageAll.lien2 }} style={styles.New} />
          <View style={styles.bande}>
            <View style={{ left: 20, top: 5 }}>
              <Image source={{ uri: ImageAll.lien2 }} style={styles.der} />
              <View style={styles.ContainerF}>
                <Text style={styles.Nom}> Riley </Text>
                <Icon name="map-marker-outline" size={20} color="#808080" />
                <View style={styles.map}>
                  <Text style={styles.Rome}>Italy, Rome</Text>
                </View>
              </View>
            </View>
            <View style={styles.troisp}>
              <Icon name="dots-horizontal" size={30} color="black" />
            </View>
          </View>
          <View style={styles.Coeur}>
            <Icon name="heart" size={24} color="white" />
            <Text style={{ color: 'white' }}> 1.2K </Text>
            <View style={{ marginLeft: 15, flexDirection: 'row', gap: 5 }}>
              <Icon name="chat-outline" size={24} color="white" />
              <Text style={{ color: 'white' }}>456</Text>
            </View>
            <View style={{ marginLeft: 15, flexDirection: 'row' }}>
              <Icon
                name="send"
                size={24}
                color="white"
                style={{ transform: [{ rotate: '-45deg' }] }}
              />
              <Text style={{ color: 'white', top: 5 }}>1.6K</Text>
            </View>
            <View>
              <View style={{ marginLeft: 140 }}>
                <Icon name="bookmark-outline" size={24} color="white" />
              </View>
            </View>
          </View>
          <View
            style={{
              justifyContent: 'flex-start',
              flexDirection: 'row',
              gap: 5,
              bottom: 50,
              left: 15,
            }}
          >
            <Text style={{ fontWeight: '300', color: '#D3D0CD' }}>
              @rely_rhythm
            </Text>
            <Text style={{ color: 'white' }}>My personal Italy 🇮🇹</Text>
          </View>
          <View>
            <View style={styles.containerf}>
              <View style={styles.viewint}>
                <View style={{ alignItems: 'flex-end' }}>
                  <Icon name="dots-horizontal" size={30} color="black" />
                </View>
              </View>
              <View style={{ bottom: 55, left: 20 }}>
                <Image source={ImageAll.enfant} style={styles.der} />
              </View>
              <View style={{ bottom: 105, left: 65 }}>
                <Text style={{ fontWeight: '500', fontSize: 15 }}>Paolo</Text>
                <View style={{ flexDirection: 'row' }}>
                  <Icon name="map-marker-outline" size={20} color="#808080" />
                  <Text style={styles.Rome}>NYC</Text>
                </View>
                <View style={{ alignItems: 'center' }}>
                  <View style={styles.containerpro}>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-evenly',
                      }}
                    >
                      <Icon name="home" size={30} color="black" />
                      <Icon
                        name="plus-circle-outline"
                        size={30}
                        color="black"
                      />
                      <Icon name="compass-outline" size={30} color="black" />
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  Circle: {
    width: 50,
    height: 80,
    borderRadius: 40,
    margin: 5,
    borderColor: '#2F221A',
    overflow: 'hidden',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  conataineradd: {
    marginLeft: 20,
    marginTop: 40,
  },
  imag: {
    width: 50,
    height: 80,
    borderRadius: 40,
    margin: 5,
    borderColor: '#D3DOCD',
    overflow: 'hidden',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  imagL: {
    width: 42,
    height: 72,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: '#D3DOCD',
  },
  container2: {
    flexDirection: 'row',
    gap: 10,
    left: 85,
    bottom: 20,
  },
  container3: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  New: {
    borderRadius: 20,
    width: 390,
    height: 570,
    backgroundColor: '#D3D0CD',
  },
  bande: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(211,208,205,0.7)',
    borderTopLeftRadius: 20,
    height: 60,
    borderTopRightRadius: 20,
  },
  der: {
    width: 35,
    height: 52,
    borderRadius: 40,
  },
  ContainerF: {
    left: 40,
    bottom: 50,
  },
  Nom: {
    fontWeight: '500',
    fontSize: 15,
  },
  map: {
    left: 20,
    bottom: 20,
  },
  Rome: {
    fontSize: 12,
    fontWeight: '300',
  },
  troisp: {
    alignItems: 'flex-end',
    bottom: 100,
  },
  Coeur: {
    bottom: 60,
    left: 10,
    flexDirection: 'row',
  },
  containerf: {
    backgroundColor: '#A9432E',
    borderRadius: 20,
    width: 390,
    height: 570,
    bottom: 20,
  },
  viewint: {
    backgroundColor: '#C8A9A6',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    bottom: 50,
    height: 60,
    width: 390,
    top: 0,
    justifyContent: 'center',
  },
  containerpro: {
    backgroundColor: 'white',
    borderRadius: 60,
    width: 200,
    height: 60,
    right: 65,
    bottom: 20,
    justifyContent: 'center',
  },
});
