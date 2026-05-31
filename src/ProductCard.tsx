import { Image, StyleSheet, Text, View } from 'react-native';

export const ProductCard = ({ item }: { item: any }) => (
  <View style={styles.card}>
    <Image source={{ uri: item.image }} style={styles.image} />
    <Text>{item.name}</Text>
    <Text>{item.price} грн</Text>
  </View>
);

const styles = StyleSheet.create({
  card: { flex: 1, margin: 5, padding: 10, backgroundColor: '#f9f9f9', alignItems: 'center', borderRadius: 8 },
  image: { width: 100, height: 100, marginBottom: 10 }
});