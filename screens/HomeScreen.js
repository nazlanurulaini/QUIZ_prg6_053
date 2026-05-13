import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator
} from 'react-native';
import axios from 'axios';

const BASE_URL = 'http://10.1.13.32:8080/api/buildings';

export default function HomeScreen({ navigation }) {
  const [buildings, setBuildings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = () => {
    setLoading(true);
    axios.get(BASE_URL)
      .then(res => setBuildings(res.data))
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', fetchData);
    return unsubscribe;
  }, [navigation]);

  const renderItem = ({ item, index }) => (
  <TouchableOpacity
    style={styles.item}
    onPress={() => navigation.navigate('Detail', { building: item })}
  >
    <Text style={styles.number}>{index + 1}</Text>
    <View>
      <Text style={styles.name}>{item.buildingName}</Text>
      <Text style={styles.price}>Rp {item.price?.toLocaleString()}</Text>
    </View>
  </TouchableOpacity>
);

  return (
    <View style={styles.container}>
      <TouchableOpacity
  style={styles.addBtn}
  onPress={() => navigation.navigate('Detail', { building: null })}
>
  <Text style={styles.addBtnText}>+ Add Data</Text>
</TouchableOpacity>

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
  addBtn: {
    backgroundColor: '#ecf0f1',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#bdc3c7',
  },
  addBtnText: { color: '#333', fontWeight: 'bold' },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  number: { width: 30, fontWeight: 'bold', color: '#555' },
  name: { fontWeight: 'bold', fontSize: 14 },
  price: { color: '#888', fontSize: 12 },
});