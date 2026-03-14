import React, { useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';
import { getProductsByCategory } from '../services/api';
import { colors } from '../styles/colors';
import { useAuth } from '../context/AuthContext';

export default function ProductsScreen({ navigation, route }) {
  const categories = route?.params?.categories || [];
  const { signOut, user } = useAuth();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const screenTitle = useMemo(() => route?.name || 'Produtos', [route?.name]);

  async function loadProducts() {
    try {
      setError('');

      if (!categories.length) {
        setProducts([]);
        setError('Nenhuma categoria foi informada.');
        return;
      }

      const results = await Promise.all(
        categories.map((category) => getProductsByCategory(category))
      );

      setProducts(results.flat());
    } catch (err) {
      setError('Não foi possível carregar os produtos. Tente novamente.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function handleRefresh() {
    setRefreshing(true);
    loadProducts();
  }

  function handleLogout() {
    signOut();
  }

  if (loading) return <Loading />;

  return (
    <View style={styles.container}>
      <View style={styles.headerBox}>
        <View>
          <Text style={styles.welcome}>Olá, {user?.username}</Text>
          <Text style={styles.categoryLabel}>Categoria: {screenTitle}</Text>
        </View>

        <Pressable style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Sair</Text>
        </Pressable>
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <FlatList
        data={products}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('Detalhes', { productId: item.id })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  welcome: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
  },
  categoryLabel: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 4,
  },
  logoutButton: {
    backgroundColor: colors.secondary,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  logoutText: {
    color: colors.white,
    fontWeight: '700',
  },
  list: {
    padding: 16,
  },
  error: {
    color: colors.danger,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
});