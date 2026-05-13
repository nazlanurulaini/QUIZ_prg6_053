import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ScrollView
} from 'react-native';
import axios from 'axios';

const BASE_URL = 'http://10.1.13.32:8080/api/buildings';

export default function DetailScreen({ route, navigation }) {
  const existingBuilding = route.params?.building ?? null;

  const [buildingName, setBuildingName] = useState(existingBuilding?.buildingName ?? '');
  const [buildingType, setBuildingType] = useState(existingBuilding?.buildingType ?? '');
  const [location, setLocation] = useState(existingBuilding?.location ?? '');
  const [buildingArea, setBuildingArea] = useState(existingBuilding?.buildingArea?.toString() ?? '');
  const [price, setPrice] = useState(existingBuilding?.price?.toString() ?? '');

  const handleAreaChange = (val) => {
    setBuildingArea(val);
    const area = parseInt(val);
    if (!isNaN(area)) {
      if (buildingType === '1') {
        setPrice((area * 150000).toString());
      } else if (buildingType === '2') {
        setPrice((area * 180000).toString());
      }
    }
  };

  const handleCreate = () => {
    if (!buildingName || !buildingType || !location || !buildingArea) {
      Alert.alert('Error', 'Semua field harus diisi!');
      return;
    }

    const payload = {
      buildingName,
      buildingType,
      location,
      buildingArea: parseInt(buildingArea),
    };

    axios.post(BASE_URL, payload)
      .then(() => {
        Alert.alert('Sukses', 'Data berhasil ditambahkan!', [
          { text: 'OK', onPress: () => navigation.goBack() }
        ]);
      })
      .catch(err => {
        console.log(err);
        Alert.alert('Error', 'Gagal menambahkan data');
      });
  };

  const handleDelete = () => {
    if (!existingBuilding || !existingBuilding.idBuilding) {
      Alert.alert('Error', 'Tidak ada data yang dipilih!');
      return;
    }

    Alert.alert(
      'Konfirmasi Hapus',
      `Yakin hapus "${existingBuilding.buildingName}"?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: () => {
            axios.delete(`${BASE_URL}/${existingBuilding.idBuilding}`)
              .then(() => {
                Alert.alert('Sukses', 'Data berhasil dihapus!', [
                  { text: 'OK', onPress: () => navigation.goBack() }
                ]);
              })
              .catch(err => {
                console.log(err);
                Alert.alert('Error', 'Gagal menghapus data');
              });
          }
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>In The House Apps</Text>
      </View>

      <Text style={styles.label}>Building Name</Text>
      <TextInput
        style={styles.input}
        value={buildingName}
        onChangeText={setBuildingName}
        placeholderTextColor="#aaa"
      />

      <Text style={styles.label}>Building Type</Text>
      <TextInput
        style={styles.input}
        value={buildingType}
        onChangeText={setBuildingType}
        placeholder="1 = Apartment, 2 = House"
        keyboardType="numeric"
        placeholderTextColor="#aaa"
      />

      <Text style={styles.label}>Location</Text>
      <TextInput
        style={styles.input}
        value={location}
        onChangeText={setLocation}
        placeholderTextColor="#aaa"
      />

      <Text style={styles.label}>Building Area</Text>
      <TextInput
        style={styles.input}
        value={buildingArea}
        onChangeText={handleAreaChange}
        keyboardType="numeric"
        placeholderTextColor="#aaa"
      />

      <Text style={styles.label}>Price</Text>
      <TextInput
        style={styles.input}
        value={price}
        editable={false}
        placeholderTextColor="#aaa"
      />

      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.addBtn} onPress={handleCreate}>
          <Text style={styles.addBtnText}>+ Add Data</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.deleteBtn, !existingBuilding && styles.deleteBtnDisabled]}
          onPress={handleDelete}
        >
          <Text style={styles.deleteBtnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#fff',
  },
  backArrow: { fontSize: 22, marginRight: 10, color: '#333' },
  headerTitle: { fontSize: 16, fontWeight: 'bold' },
  label: { marginLeft: 15, marginTop: 15, fontWeight: 'bold', color: '#333' },
  input: {
    marginHorizontal: 15,
    marginTop: 5,
    borderWidth: 1,
    borderColor: '#bdc3c7',
    borderRadius: 6,
    padding: 10,
    backgroundColor: '#f9f9f9',
    color: '#333',
  },
  btnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: 15,
    marginTop: 25,
  },
  addBtn: {
    backgroundColor: '#2c3e50',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  addBtnText: { color: '#fff', fontWeight: 'bold' },
  deleteBtn: {
    backgroundColor: '#c0392b',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  deleteBtnDisabled: {
    backgroundColor: '#e0a0a0',
  },
  deleteBtnText: { color: '#fff', fontWeight: 'bold' },
});