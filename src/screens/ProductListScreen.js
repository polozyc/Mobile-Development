import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  FlatList,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';
import { fetchProductsByCategory } from '../services/api';
import ProductCard from '../components/ProductCard';
import { useFocusEffect } from '@react-navigation/native';

const MASCULINE_CATEGORIES = [
  { key: 'mens-shirts', label: 'Camisas' },
  { key: 'mens-shoes', label: 'Calçados' },
  { key: 'mens-watches', label: 'Relógios' },
];

const FEMININE_CATEGORIES = [
  { key: 'womens-bags', label: 'Bolsas' },
  { key: 'womens-dresses', label: 'Vestidos' },
  { key: 'womens-jewellery', label: 'Joias' },
  { key: 'womens-shoes', label: 'Calçados' },
  { key: 'womens-watches', label: 'Relógios' },
];

export default function ProductListScreen({ navigation }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  // Main tab: 0 = Masculino, 1 = Feminino
  const [mainTab, setMainTab] = useState(0);

  // Sub-category selected
  const [selectedMascCategory, setSelectedMascCategory] = useState(MASCULINE_CATEGORIES[0].key);
  const [selectedFemCategory, setSelectedFemCategory] = useState(FEMININE_CATEGORIES[0].key);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const currentCategory =
    mainTab === 0 ? selectedMascCategory : selectedFemCategory;

  const loadProducts = async (category) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchProductsByCategory(category);
      setProducts(data);
    } catch (err) {
      setError('Não foi possível carregar os produtos. Verifique sua conexão.');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      loadProducts(currentCategory);
    }, [currentCategory])
  );

  const handleLogout = () => {
    Alert.alert('Sair', 'Deseja realmente sair?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: () => dispatch(logout()) },
    ]);
  };

  const handleCategoryChange = (key) => {
    if (mainTab === 0) {
      setSelectedMascCategory(key);
    } else {
      setSelectedFemCategory(key);
    }
  };

  const subCategories = mainTab === 0 ? MASCULINE_CATEGORIES : FEMININE_CATEGORIES;
  const selectedSub = mainTab === 0 ? selectedMascCategory : selectedFemCategory;

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View>
          <Text style={styles.greeting}>Olá, {user?.name} 👋</Text>
          <Text style={styles.topBarSub}>Explore nosso catálogo</Text>
        </View>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>

      {/* Main Tabs: Masculino / Feminino */}
      <View style={styles.mainTabRow}>
        {['Masculino', 'Feminino'].map((label, index) => (
          <TouchableOpacity
            key={label}
            style={[styles.mainTab, mainTab === index && styles.mainTabActive]}
            onPress={() => setMainTab(index)}
            activeOpacity={0.8}
          >
            <Text style={[styles.mainTabText, mainTab === index && styles.mainTabTextActive]}>
              {index === 0 ? '♂ ' : '♀ '}{label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Sub-category chips */}
      <View style={styles.chipsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsScroll}>
          {subCategories.map((cat) => (
            <TouchableOpacity
              key={cat.key}
              style={[styles.chip, selectedSub === cat.key && styles.chipActive]}
              onPress={() => handleCategoryChange(cat.key)}
              activeOpacity={0.8}
            >
              <Text style={[styles.chipText, selectedSub === cat.key && styles.chipTextActive]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Content */}
      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#e94560" />
          <Text style={styles.loadingText}>Carregando produtos...</Text>
        </View>
      ) : error ? (
        <View style={styles.centerContainer}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={() => loadProducts(currentCategory)}>
            <Text style={styles.retryText}>Tentar novamente</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
            />
          )}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.centerContainer}>
              <Text style={styles.emptyText}>Nenhum produto encontrado.</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  greeting: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  topBarSub: {
    color: '#888',
    fontSize: 12,
    marginTop: 2,
  },
  logoutBtn: {
    backgroundColor: '#e94560',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  logoutText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  mainTabRow: {
    flexDirection: 'row',
    marginHorizontal: 20,
    backgroundColor: '#16213e',
    borderRadius: 14,
    padding: 4,
    marginBottom: 12,
  },
  mainTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  mainTabActive: {
    backgroundColor: '#e94560',
    shadowColor: '#e94560',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 4,
  },
  mainTabText: {
    color: '#888',
    fontWeight: '600',
    fontSize: 14,
  },
  mainTabTextActive: {
    color: '#fff',
  },
  chipsContainer: {
    marginBottom: 12,
  },
  chipsScroll: {
    paddingHorizontal: 20,
    gap: 8,
  },
  chip: {
    backgroundColor: '#16213e',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1.5,
    borderColor: '#0f3460',
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: '#0f3460',
    borderColor: '#e94560',
  },
  chipText: {
    color: '#888',
    fontSize: 13,
    fontWeight: '500',
  },
  chipTextActive: {
    color: '#fff',
    fontWeight: '700',
  },
  listContent: {
    paddingHorizontal: 12,
    paddingBottom: 24,
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  loadingText: {
    color: '#888',
    marginTop: 12,
    fontSize: 14,
  },
  errorIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  errorText: {
    color: '#e94560',
    textAlign: 'center',
    marginBottom: 16,
    fontSize: 14,
    paddingHorizontal: 32,
  },
  retryBtn: {
    backgroundColor: '#e94560',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  retryText: {
    color: '#fff',
    fontWeight: '700',
  },
  emptyText: {
    color: '#888',
    fontSize: 15,
  },
});
