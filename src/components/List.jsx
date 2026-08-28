import { View, Text, StyleSheet } from 'react-native';

export default function List({ filmes }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Filmes cadastrados</Text>

      {filmes.map((filme, index) => (
        <View style={styles.filme} key={index}>
          <Text style={styles.nome}>{filme.titulo}</Text>
          <Text>Gênero: {filme.genero}</Text>
          <Text>Ano: {filme.ano}</Text>
          <Text>Duração: {filme.duracao}</Text>
          <Text>Avaliação: {filme.avaliacao}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  filme: {
    backgroundColor: '#f0eef5',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
  },

  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
});