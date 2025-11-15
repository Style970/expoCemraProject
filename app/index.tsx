import { Link } from 'expo-router';
import { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import IPInfo, { IPInfoContext } from 'ip-info-react';

export default function HomeScreen() {
  
  return (
    <View style={styles.container}>
      <Text>Home</Text>
      
       <Link href="/Grid">Grid View</Link>
       
       <Link style={styles.link} href="/cemra">Cemra</Link>

       <Link href="/WithVideoBackground">with google vision</Link>
          
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  link:{
    
  },
});

