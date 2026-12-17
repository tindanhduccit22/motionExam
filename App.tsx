import React, { useEffect, useState } from 'react';
import {Button, NativeEventEmitter,TextInput, NativeModules, Platform, StatusBar, StyleSheet, Text,VirtualizedList, View} from 'react-native';
import MotionModule from './MotionExam';
import { getAuth, signInAnonymously } from '@react-native-firebase/auth';
import axios from "axios";
import type { AxiosRequestConfig, AxiosResponse, AxiosError } from "axios";
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const TOP_INSET =
  Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) : 44;

const {MotionModule} = NativeModules;

const [isAvailable,setAvailable] = useState(false)
const [currentMotion,setCurrentMotion] = useState('')
const [isTracking, setTracking] = useState(false)

const [valueX,setvalueX] = useState('')
const [valueY,setvalueY] = useState('')
const [valueZ,setvalueZ] = useState('')

const handleStart = () =>
  MotionModule?.startTracking()
  setTracking(true)
const handleStop = () =>
  MotionModule?.stopTracking()
  setTracking(false)
useEffect(() => {
    const eventEmitter = new NativeEventEmitter(MotionModule);
    let eventListener = eventEmitter.addListener('EventReminder', event => {
      console.log(event.eventProperty) // "someValue"
    });
    return () => {
      eventListener.remove();
    };
  }, []);
const

  export default function App() {

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <Text style={styles.title}>Motion Sensor Tracker</Text>
      <Text style={styles.subtitle}>
        x.setValueX : unknown
      </Text>
      <Text style={styles.subtitle}>
        y.setValueY : unkhown
      </Text>
      <Text style={styles.subtitle}>
        z.setValueZ : unkhown
      </Text>
      <Text style={styles.subtitle}>
        Magnitude
      </Text>
      <Text style={styles.subtitle}>
        Shake
      </Text>

      <Button
          title="Tracking"
        />
    </View>
  );
}

type ItemData = {
  id: string;
  title: string;
};

const getItem = (_data: unknown, index: number): ItemData => ({
  id: Math.random().toString(12).substring(0),
  title: `Item ${index + 1}`,
});

const getItemCount = (_data: unknown) => 50;

type ItemProps = {
  title: string;
};

const Item = ({title}: ItemProps) => (
  <View style={styles.item}>
    <Text style={styles.title}>{title}</Text>
  </View>
);
useEffect(() => {
    signInAnonymously(getAuth())
      .then(() => {
        console.log('User signed in anonymously');
      })
      .catch(error => {
        if (error.code === 'auth/operation-not-allowed') {
          console.log('Enable anonymous in your firebase console.');
        }
        console.error(error);
      });
const response = await axios.get(
    "https://file.eiu.io.vn/products_exam_1000.json"
  );
  export default function Q2() {
    return(
       <SafeAreaProvider>
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.title}>Product Manager</Text>
      <VirtualizedList
        initialNumToRender={4}
        renderItem={({item}) => <Item title={item.title} />}
        keyExtractor={item => item.id}
        getItemCount={getItemCount}
        getItem={getItem}
      />
    </SafeAreaView>
  </SafeAreaProvider>
    )
    }
)
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingTop:  24,
    paddingHorizontal: 24,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111111',
  },
  subtitle: {
    fontSize: 15,
    color: '#444444',
  },
});

