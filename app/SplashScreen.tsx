import React from 'react';
import { View, Text, StyleSheet, StatusBar, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const SplashScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A232E" />
      <LinearGradient
        colors={["#0A232E", "#183B4A"]}
        style={StyleSheet.absoluteFill}
      />
      {/* Dotted pattern overlay */}
      <Image
        source={require('../assets/images/dots-bg.png')}
        style={styles.dots}
        resizeMode="repeat"
      />
      <View style={styles.centerContent}>
        <Image
          source={require('../assets/images/splash-icon.png')}
          style={styles.logo}
        />
        <Text style={styles.title}>Tech App</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A232E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dots: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: 0.15,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 24,
    borderRadius: 20,
  },
  title: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export default SplashScreen;
