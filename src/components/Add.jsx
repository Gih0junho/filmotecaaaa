import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function Add({ adicionarFilme }) {
  const [titulo, setTitulo] = useState('');
  const [genero, setGenero] = useState('');
  const [ano, setAno] = useState('');
  const [duracao, setDuracao] = useState('');
  const [avaliacao, setAvaliacao] = useState('');

  function adicionar() {
    if (!titulo || !genero || !ano || !duracao || !avaliacao) {
      return;
    }

    adicionarFilme({
      titulo,
      genero,
      ano,
      duracao,
      avaliacao
    });

    setTitulo('');
    setGenero('');
    setAno('');
    setDuracao('');
    setAvaliacao('');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Adicionar filme</Text>

      <TextInput
        style={styles.input}
        placeholder="T¡tulo"
        value={titulo}
        onChangeText={setTitulo}
      />

      <TextInput
        style={styles.input}
        placeholder="Gˆnero"
        value={genero}
        onChangeText={setGenero}
      />

      <TextInput
        style={styles.input}
        placeholder="Ano"
        value={ano}
        onChangeText={setAno}
      />

      <TextInput
        style={styles.input}
        placeholder="Dura‡Æo"
        value={duracao}
        onChangeText={setDuracao}
      />

      <TextInput
        style={styles.input}
        placeholder="Avalia‡Æo"
        value={avaliacao}
        onChangeText={setAvaliacao}
      />

      <TouchableOpacity style={styles.botao} onPress={adicionar}>
        <Text style={styles.textoBotao}>Adicionar filme</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10
  },
  botao: {
    backgroundColor: '#6C4AB6',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center'
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold'
  }
});
