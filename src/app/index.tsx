import { useMemo, useState } from 'react';
import { Button, FlatList, Image, StyleSheet, Text, TextInput, View } from 'react-native';

const products = [
  { 
    id: '1', 
    name: 'Бездротові навушники', 
    price: 2200, 
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=300&auto=format&fit=crop' 
  },
  { 
    id: '2', 
    name: 'Спортивне взуття', 
    price: 1800, 
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=300&auto=format&fit=crop' 
  },
  { 
    id: '3', 
    name: 'Смарт-годинник', 
    price: 3500, 
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=300&auto=format&fit=crop' 
  },
  { 
    id: '4', 
    name: 'Кавоварка еспресо', 
    price: 1200, 
    image: 'https://picsum.photos/id/43/300/300'
  },
];

const ProductCard = ({ item }: { item: any }) => (
  <View style={styles.card}>
    <View style={styles.imageContainer}>
      <Image 
        source={{ uri: item.image }} 
        style={styles.image} 
        resizeMode="cover" 
      />
    </View>
    <View style={styles.cardContent}>
      <Text style={styles.productName}>{item.name}</Text>
      <Text style={styles.productPrice}>{item.price} грн</Text>
    </View>
  </View>
);

export default function Index() {
  const [search, setSearch] = useState('');
  const [sortAsc, setSortAsc] = useState(true);

  const filteredData = useMemo(() => {
    return products
      .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => sortAsc ? a.price - b.price : b.price - a.price);
  }, [search, sortAsc]);

  return (
    <View style={styles.container}>
      {/* Світлий контейнер, щоб все було видно навіть у темній темі */}
      <View style={styles.controlsContainer}>
        <TextInput 
          style={styles.input} 
          placeholder="Пошук..." 
          placeholderTextColor="#999"
          onChangeText={setSearch} 
        />
        <Button 
          title={sortAsc ? "Спочатку дешевші" : "Спочатку дорожчі"} 
          onPress={() => setSortAsc(!sortAsc)} 
        />
      </View>
      <FlatList
        data={filteredData}
        keyExtractor={item => item.id}
        numColumns={2}
        renderItem={({ item }) => <ProductCard item={item} />}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    marginTop: 40,
    backgroundColor: '#f0f0f0' 
  },
  controlsContainer: {
    padding: 10,
    backgroundColor: '#fff', 
    elevation: 2, 
  },
  input: { 
    backgroundColor: '#fafafa', 
    color: '#000', 
    borderWidth: 1, 
    borderColor: '#e0e0e0', 
    padding: 12, 
    marginBottom: 10, 
    borderRadius: 8,
    fontSize: 16
  },
  list: { 
    padding: 5,
    paddingBottom: 20 
  },
  card: { 
    flex: 1, 
    margin: 5, 
    backgroundColor: '#fff', 
    borderRadius: 8,
    overflow: 'hidden', 
    elevation: 3, 
  },
  imageContainer: {
    width: '100%',
    height: 150, 
    backgroundColor: '#f9f9f9', 
  },
  image: { 
    width: '100%', 
    height: '100%',
  },
  cardContent: {
    padding: 10,
    alignItems: 'center',
  },
  productName: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
    marginBottom: 5,
    textAlign: 'center',
  },
  productPrice: {
    fontSize: 16,
    color: '#007AFF', 
    fontWeight: 'bold',
  }
});