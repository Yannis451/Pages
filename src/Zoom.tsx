import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  TouchableWithoutFeedback,
  ScrollView,
} from 'react-native';
import React, { useRef, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Animated } from 'react-native';
import ImageAll from './ImageAll';

const { width } = Dimensions.get('window');

// ✅ Composant zoomable réutilisable
const ZoomableImage = ({ source, style }: { source: any; style: any }) => {
  const scale = useRef(new Animated.Value(1)).current;
  const [zoomed, setZoomed] = useState(false);

  const handlePress = () => {
    Animated.timing(scale, {
      toValue: zoomed ? 1 : 2,
      duration: 300,
      useNativeDriver: true,
    }).start();
    setZoomed(!zoomed);
  };
  return (
    <TouchableWithoutFeedback onPress={handlePress}>
      <Animated.Image
        source={source}
        style={[style, { transform: [{ scale }] }]}
      />
    </TouchableWithoutFeedback>
  );
};

export default function InterY() {
  return (
    <ScrollView>
    <SafeAreaView>
      <View style={styles.tittle}>
        <Text style={{ fontWeight: '400', fontSize: 40 }}>
          <Icon name="star" size={50} color="black" /> <Text>Glimpse</Text>
        </Text>
        <Text>YOUR STORY IN EVERY SNAP</Text>
      </View>

      <View style={styles.container1}>
        <View style={[styles.capsule, { backgroundColor: '#2F221A' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <ZoomableImage source={ImageAll.enfant} style={styles.image1} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
      </View>

      <View style={styles.container2}>
        <ZoomableImage source={{ uri: ImageAll.lien2 }} style={styles.image2} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#2F221A' }]} />
      </View>

      <View style={styles.container3}>
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#2F221A' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <ZoomableImage source={ImageAll.lien3} style={styles.image3} />
      </View>

      <View style={styles.container5}>
        <View style={[styles.capsule, { backgroundColor: 'black' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <ZoomableImage source={ImageAll.lien4} style={styles.image4} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
      </View>

      <View style={styles.container6}>
        <ZoomableImage source={ImageAll.lien5} style={styles.image5} />
        <View style={[styles.capsule, { backgroundColor: '#2F221A' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <View style={[styles.capsule, { backgroundColor: '#D3D0CD' }]} />
        <ZoomableImage source={ImageAll.lien6} style={styles.ImageL6} />
      </View>

      <View style={styles.container7}>
        <View style={styles.button}>
          <TouchableOpacity>
            <Text style={{ color: 'white' }}>Start</Text>
          </TouchableOpacity>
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
  },
  capsule: {
    width: 40,
    height: 80,
    borderRadius: 20,
    overflow: 'hidden',
    margin: 5,
  },
  container1: {
    flexDirection: 'row',
    marginTop: 70,
    overflow: 'hidden',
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
    width: '45%',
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
});
