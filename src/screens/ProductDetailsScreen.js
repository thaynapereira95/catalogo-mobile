import React, { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import Loading from '../components/Loading';
import { getProductById } from '../services/api';
import { colors } from '../styles/colors';

export default function ProductDetailsScreen({ route }) {
  const { productId } = route.params;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await getProductById(productId);
        setProduct(response);
      } catch (err) {
        setError('Erro ao carregar os detalhes do produto.');
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [productId]);

  if (loading) return <Loading />;

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.brand}>{product.brand}</Text>
      <Text style={styles.description}>{product.description}</Text>

      <View style={styles.infoBox}>
        <Text style={styles.info}>Preço: R$ {product.price}</Text>
        <Text style={styles.info}>Desconto: {product.discountPercentage}%</Text>
        <Text style={styles.info}>Avaliação: {product.rating}</Text>
        <Text style={styles.info}>Estoque: {product.stock}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: colors.background,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  image: {
    width: '100%',
    height: 280,
    borderRadius: 18,
    backgroundColor: '#e5e7eb',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 6,
  },
  brand: {
    fontSize: 15,
    color: colors.primary,
    fontWeight: '700',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.text,
    marginBottom: 18,
  },
  infoBox: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  info: {
    fontSize: 15,
    color: colors.text,
    marginBottom: 8,
  },
  error: {
    color: colors.danger,
    fontSize: 16,
  },
});