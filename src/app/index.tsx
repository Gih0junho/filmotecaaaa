import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import Header from '@/components/Header';
import Add from '@/components/Add';
import List from '@/components/List';

export default function HomeScreen() {
  const [filmes, setFilmes] = useState([
    {
      titulo: 'Interestelar',
      genero: 'Fic‡Æo Cient¡fica',
      ano: '2014',
      duracao: '2h 49min',
      avaliacao: '9.0',
    },
    {
      titulo: 'O Batman',
      genero: 'A‡Æo',
      ano: '2022',
      duracao: '2h 56min',
      avaliacao: '8.5',
    },
  ]);

  function adicionarFilme(filme) {
    setFilmes(prev => [...prev, filme]);
  }

  return (
    <ScrollView style={styles.container}>
      <Header />
      <Add adicionarFilme={adicionarFilme} />
      <List filmes={filmes} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
