import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import * as Network from 'expo-network';

export default function NetworkScreen() {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);
  const [networkType, setNetworkType] = useState<string>('Desconhecido');

  const getNetworkInfo = async () => {
    const state = await Network.getNetworkStateAsync();

    setIsConnected(state.isConnected ?? false);

    if (state.type === Network.NetworkStateType.WIFI) {
      setNetworkType('Wi-Fi');
    } else if (state.type === Network.NetworkStateType.CELLULAR) {
      setNetworkType('Dados móveis');
    } else {
      setNetworkType('Sem conexão');
    }
  };

  useEffect(() => {
    getNetworkInfo();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Rede de Internet</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Status da conexão:</Text>
        <Text style={styles.value}>
          {isConnected ? 'Conectado ✅' : 'Desconectado ❌'}
        </Text>

        <Text style={styles.label}>Tipo de rede:</Text>
        <Text style={styles.value}>{networkType}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={getNetworkInfo}>
        <Text style={styles.buttonText}>Atualizar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    color: '#555',
    marginTop: 10,
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 4,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 6,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
