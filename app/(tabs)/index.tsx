import { useState } from 'react';
import { StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Image } from 'expo-image';

// Sample products (tum apne hisaab se images aur names change kar sakte ho)
const products = [
  { id: '1', name: 'T-shirt', price: 2000, image: require('@/assets/product image/t-shirt.jpg') },
  { id: '2', name: 'Shoes', price: 7000, image: require('@/assets/product image/shoes.jpeg') },
  { id: '3', name: 'Bag', price: 3000, image: require('@/assets/product image/bag.jpg') },
];

export default function HomeScreen() {
  const [cart, setCart] = useState<string[]>([]);

  const addToCart = (productName: string) => {
    setCart([...cart, productName]);
    Alert.alert('Added to Cart', `${productName} has been added to your cart`);
  };

  const renderItem = ({ item }: { item: typeof products[0] }) => (
    <ThemedView style={styles.productCard}>
      <Image source={item.image} style={styles.productImage} />
      <ThemedText type="subtitle">{item.name}</ThemedText>
      <ThemedText>Price: Rs {item.price}</ThemedText>
      <TouchableOpacity
        style={styles.button}
        onPress={() => addToCart(item.name)}
      >
        <ThemedText style={styles.buttonText}>Add to Cart</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Welcome to E-Shop!</ThemedText>
      <ThemedText style={{ marginBottom: 10 }}>Your cart has {cart.length} items</ThemedText>
      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 50 }}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    marginTop: 50,
    marginBottom: 50,
  },
  productCard: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    alignItems: 'center',
  },
  productImage: {
    width: 300,
    height: 200,
    objectFit: 'cover',
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
