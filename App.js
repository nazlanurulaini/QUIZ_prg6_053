import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import ApartScreen from './screens/ApartScreen';
import HouseScreen from './screens/HouseScreen';
import DetailScreen from './screens/DetailScreen';

const Stack = createNativeStackNavigator();

function RentScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('Apart');

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ flex: 1 }}>
        {activeTab === 'Apart' ? (
          <ApartScreen navigation={navigation} />
        ) : (
          <HouseScreen navigation={navigation} />
        )}
      </View>

      <View style={styles.btnRow}>
        <TouchableOpacity
          style={[styles.btn, activeTab === 'Apart' && styles.btnActive]}
          onPress={() => setActiveTab('Apart')}
        >
          <Text style={[styles.btnText, activeTab === 'Apart' && styles.btnTextActive]}>
            Apart
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, activeTab === 'House' && styles.btnActive]}
          onPress={() => setActiveTab('House')}
        >
          <Text style={[styles.btnText, activeTab === 'House' && styles.btnTextActive]}>
            House
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerTitle: 'In The House Apps',
          headerStyle: { backgroundColor: '#fff' },
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={({ navigation }) => ({
            headerRight: () => (
              <TouchableOpacity
                style={styles.rentBtn}
                onPress={() => navigation.navigate('Rent')}
              >
                <Text style={styles.rentBtnText}>RENT</Text>
              </TouchableOpacity>
            ),
          })}
        />
        <Stack.Screen name="Rent" component={RentScreen} />
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  rentBtn: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    backgroundColor: '#c0392b',
    borderRadius: 4,
    marginRight: 10,
  },
  rentBtnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  btnRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    padding: 10,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  btn: {
    paddingVertical: 8,
    paddingHorizontal: 30,
    borderRadius: 6,
    backgroundColor: '#ecf0f1',
    borderWidth: 1,
    borderColor: '#bdc3c7',
  },
  btnActive: {
    backgroundColor: '#2980b9',
    borderColor: '#2980b9',
  },
  btnText: {
    color: '#333',
    fontWeight: 'bold',
  },
  btnTextActive: {
    color: '#fff',
  },
});