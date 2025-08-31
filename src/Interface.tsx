import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableWithoutFeedback,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ImageAll from './ImageAll';
import { Animated } from 'react-native';
import { useRef, useState } from 'react';
import { BlurView } from '@react-native-community/blur';
import { NavigationAction } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

export default function Inter() {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const [Zoomed, setZoomed] = useState(false);
  const handlepress = () => {
    Animated.timing(scaleAnim, {
      toValue: Zoomed ? 1 : 2,
      duration: 300,
      useNativeDriver: true,
    }).start();
    setZoomed(!Zoomed);
  };
  return (
    <ScrollView>
    <SafeAreaView>
      <View style={styles.tittle}>
        <Text style={{ fontWeight: '400', fontSize: 40 }}>
          <Icon name="star" size={50} color="black" />{' '}
          <Text style={{}}>Glimpse</Text>
        </Text>
        <Text>YOUR STORY IN EVERY SNAP</Text>
      </View>
      <View style={styles.container1}>
        {Zoomed && <View style={styles.fakeBlur} />}
        <View style={[styles.capsule, { backgroundColor: 'black' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <TouchableWithoutFeedback onPress={handlepress}>
          <Animated.Image
            source={ImageAll.enfant}
            style={[styles.image1, { transform: [{ scale: scaleAnim }] }]}
          />
        </TouchableWithoutFeedback>
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
      </View>
      <View style={styles.container2}>
        <TouchableWithoutFeedback onPress={handlepress}>
          <Animated.Image
            source={{ uri: ImageAll.lien2 }}
            style={[styles.image2, { transform: [{ scale: scaleAnim }] }]}
          />
        </TouchableWithoutFeedback>
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: 'black' }]} />
      </View>
      <View style={styles.container3}>
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: 'black' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <Image source={ImageAll.lien3} style={styles.image3} />
      </View>
      <View style={styles.container5}>
        <View style={[styles.capsule, { backgroundColor: 'black' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <Image source={ImageAll.lien4} style={styles.image4} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
      </View>
      <View style={styles.container6}>
        <Image source={ImageAll.lien5} style={styles.image5} />
        <View style={[styles.capsule, { backgroundColor: 'black' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <Image source={ImageAll.lien6} style={styles.ImageL6} />
      </View>
      <View style={styles.container7}>
        <View style={styles.button}>
          <View>
            <TouchableOpacity>
              <Text style={{ color: 'white' }}>Start</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tittle: {
    paddingTop: 90,
    alignItems: 'center',
    gap: 0,
  },
  capsule: {
    width: 40,
    height: 80,
    borderRadius: 20,
    margin: 5,
  },
  container1: {
    flexDirection: 'row',
    marginTop: 70,
  },
  image1: {
    width: '50%',
    height: '80%',
    borderRadius: 40,
  },
  image2: {
    borderTopRightRadius: 40,
    width: '38%',
    height: '100%',
    borderBottomRightRadius: 40,
  },
  container2: {
    flexDirection: 'row',
    marginTop: 10,
  },
  container3: {
    flexDirection: 'row',
    marginTop: 10,
  },
  image3: {
    width: '38%',
    height: '100%',
    borderTopLeftRadius: 40,
    borderBottomLeftRadius: 40,
  },
  container5: {
    flexDirection: 'row',
    marginTop: 10,
  },
  image4: {
    width: '38%',
    height: '100%',
    borderRadius: 40,
  },
  container6: {
    flexDirection: 'row',
    marginTop: 10,
  },
  image5: {
    width: '38%',
    height: '100%',
    borderTopRightRadius: 40,
    borderBottomRightRadius: 40,
  },
  button: {
    borderRadius: 30,
    backgroundColor: '#2F221A',
    marginTop: 30,
    width: 350,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container7: {
    alignItems: 'center',
    marginTop: 20,
  },
  ImageL6: {
    borderTopLeftRadius: 40,
    borderBottomLeftRadius: 40,
    width: '38%',
    height: '100%',
  },
  fakeBlur: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    zIndex: 1,
  },
});
