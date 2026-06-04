import { View, Text, StyleSheet } from 'react-native';

export default function VeiculoDetalhe({ route }) {
  const { item } = route.params || {};
  if (!item) {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Detalhe</Text>
        <Text style={styles.info}>Nenhum veículo selecionado.</Text>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{item.modelo}</Text>
      <Text style={styles.info}>Ano: {item.ano}</Text>
      <Text style={styles.info}>Cor: {item.cor}</Text>
      <Text style={styles.info}>Motor: {item.motor}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    paddingTop: 40,
    paddingHorizontal: 16,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e94560',
    marginBottom: 12,
  },
  info: {
    fontSize: 16,
    color: '#ccc',
    marginBottom: 6,
  },
});
