import React, { useEffect, useState } from 'react';
import {Button, NativeEventEmitter, NativeModules, Platform, StatusBar, StyleSheet, Text, View} from 'react-native';
import MotionModule from './MotionExam';
import { getAuth, signInAnonymously } from '@react-native-firebase/auth';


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
  export default function Q2() {
    return(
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
