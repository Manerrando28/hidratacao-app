import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Index() {
  const [copos, setCopos] = useState(0);
  const [metaAtingida, setMetaAtingida] = useState(false);

  useEffect(() => {
    if (copos >= 8) {
      setMetaAtingida(true);
    } else {
      setMetaAtingida(false);
    }
  }, [copos]);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>💧 Contador de Hidratação</Text>
      <Text style={styles.contador}>Copos: {copos}</Text>

      {metaAtingida && (
        <Text style={styles.meta}>🏆 Meta do dia atingida!</Text>
      )}

      <TouchableOpacity style={styles.botao} onPress={() => setCopos(copos + 1)}>
        <Text style={styles.botaoTexto}>+ Adicionar Copo</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoResetar} onPress={() => setCopos(0)}>
        <Text style={styles.botaoTexto}>Resetar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 28,
    color: '#00bfff',
    marginBottom: 20,
    fontWeight: 'bold',
  },
  contador: {
    fontSize: 24,
    color: '#fff',
    marginBottom: 20,
  },
  meta: {
    fontSize: 22,
    color: '#32cd32',
    marginBottom: 20,
    fontWeight: 'bold',
  },
  botao: {
    backgroundColor: '#1e90ff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  botaoResetar: {
    backgroundColor: '#ff4500',
    padding: 15,
    borderRadius: 10,
  },
  botaoTexto: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
});
