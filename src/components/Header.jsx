import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.titulo}>?? Cat logo de Filmes</Text>
      <Text style={styles.subtitulo}>Meus filmes favoritos</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#6C4AB6',
    padding: 25,
    alignItems: 'center',
  },
  titulo: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitulo: {
    color: '#eee',
    marginTop: 5,
  },
});
