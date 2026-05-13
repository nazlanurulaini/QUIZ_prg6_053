import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator
} from 'react-native';
import axios from 'axios';

const BASE_URL = 'http://10.1.13.32:8080/api/buildings'; 

export default function HouseScreen({ navigation }) {
  const [buildings, setBuildings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${BASE_URL}/type/2`)
      .then(res => setBuildings(res.data))
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  const renderItem = ({ item, index }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate('Detail', { building: item })}
    >
      <Text style={styles.number}>{index + 1}</Text>
      <View>
        <Text style={styles.name}>{item.buildingName}</Text>
        <Text style={styles.location}>{item.location}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#c0392b" />
      ) : (
        <FlatList
          data={buildings}
          keyExtractor={(item) => item.idBuilding.toString()}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 10 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  number: { width: 30, fontWeight: 'bold', color: '#555' },
  name: { fontWeight: 'bold', fontSize: 14 },
  location: { color: '#888', fontSize: 12 },
});