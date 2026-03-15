import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { fetchProductById } from '../services/api';

const { width } = Dimensions.get('window');

export default function ProductDetailScreen({ route, navigation }) {
  const { productId } = route.params;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    loadProduct();
  }, [productId]);

  const loadProduct = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchProductById(productId);
      setProduct(data);
    } catch (err) {
      setError('Não foi possível carregar o produto.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#e94560" />
        <Text style={styles.loadingText}>Carregando produto...</Text>
      </View>
    );
  }

  if (error || !product) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={loadProduct}>
          <Text style={styles.retryText}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const discountedPrice = product.price * (1 - product.discountPercentage / 100);
  const allImages = product.images || [product.thumbnail];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Main Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: allImages[selectedImage] || product.thumbnail }}
          style={styles.mainImage}
          resizeMode="cover"
        />
        {/* Discount Badge */}
        {product.discountPercentage > 0 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountBadgeText}>-{Math.round(product.discountPercentage)}%</Text>
          </View>
        )}
      </View>

      {/* Thumbnail Strip */}
      {allImages.length > 1 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.thumbnailStrip}
        >
          {allImages.map((img, index) => (
            <TouchableOpacity key={index} onPress={() => setSelectedImage(index)}>
              <Image
                source={{ uri: img }}
                style={[styles.thumbnail, selectedImage === index && styles.thumbnailActive]}
              />
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* Product Info */}
      <View style={styles.infoCard}>
        {/* Brand & Category */}
        <View style={styles.tagRow}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{product.brand || product.category}</Text>
          </View>
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>⭐ {product.rating?.toFixed(1)}</Text>
          </View>
        </View>

        {/* Name */}
        <Text style={styles.productName}>{product.title}</Text>

        {/* Price */}
        <View style={styles.priceRow}>
          <Text style={styles.priceDiscounted}>${discountedPrice.toFixed(2)}</Text>
          {product.discountPercentage > 0 && (
            <Text style={styles.priceOriginal}>${product.price.toFixed(2)}</Text>
          )}
        </View>

        {/* Discount info */}
        {product.discountPercentage > 0 && (
          <View style={styles.savingsRow}>
            <Text style={styles.savingsText}>
              💰 Economia de ${(product.price - discountedPrice).toFixed(2)} ({Math.round(product.discountPercentage)}% de desconto)
            </Text>
          </View>
        )}

        {/* Divider */}
        <View style={styles.divider} />

        {/* Description */}
        <Text style={styles.sectionTitle}>Descrição</Text>
        <Text style={styles.description}>{product.description}</Text>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Details Grid */}
        <Text style={styles.sectionTitle}>Informações</Text>
        <View style={styles.detailsGrid}>
          <DetailItem label="Estoque" value={`${product.stock} unidades`} />
          <DetailItem label="SKU" value={product.sku || '-'} />
          <DetailItem label="Categoria" value={product.category} />
          <DetailItem label="Garantia" value={product.warrantyInformation || '-'} />
          <DetailItem label="Entrega" value={product.shippingInformation || '-'} />
          <DetailItem label="Devoluções" value={product.returnPolicy || '-'} />
        </View>

        {/* Reviews */}
        {product.reviews && product.reviews.length > 0 && (
          <>
            <View style={styles.divider} />
            <Text style={styles.sectionTitle}>Avaliações</Text>
            {product.reviews.slice(0, 3).map((review, index) => (
              <View key={index} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewName}>{review.reviewerName}</Text>
                  <Text style={styles.reviewRating}>{'⭐'.repeat(review.rating)}</Text>
                </View>
                <Text style={styles.reviewComment}>{review.comment}</Text>
              </View>
            ))}
          </>
        )}

        <View style={{ height: 32 }} />
      </View>
    </ScrollView>
  );
}

const DetailItem = ({ label, value }) => (
  <View style={styles.detailItem}>
    <Text style={styles.detailLabel}>{label}</Text>
    <Text style={styles.detailValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  centerContainer: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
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
  imageContainer: {
    width: '100%',
    height: 300,
    backgroundColor: '#16213e',
    position: 'relative',
  },
  mainImage: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: '#e94560',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  discountBadgeText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 13,
  },
  thumbnailStrip: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  thumbnailActive: {
    borderColor: '#e94560',
  },
  infoCard: {
    backgroundColor: '#16213e',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -16,
    padding: 24,
  },
  tagRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  tag: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: {
    color: '#aaa',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  ratingBadge: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  ratingText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  productName: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 30,
    marginBottom: 14,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  priceDiscounted: {
    color: '#e94560',
    fontSize: 28,
    fontWeight: '800',
  },
  priceOriginal: {
    color: '#666',
    fontSize: 18,
    textDecorationLine: 'line-through',
    fontWeight: '500',
  },
  savingsRow: {
    backgroundColor: '#0f3460',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 4,
  },
  savingsText: {
    color: '#6bcb77',
    fontSize: 13,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#0f3460',
    marginVertical: 20,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 12,
  },
  description: {
    color: '#aaa',
    fontSize: 14,
    lineHeight: 22,
  },
  detailsGrid: {
    gap: 10,
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#0f3460',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  detailLabel: {
    color: '#888',
    fontSize: 13,
    fontWeight: '500',
  },
  detailValue: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    maxWidth: '60%',
    textAlign: 'right',
  },
  reviewCard: {
    backgroundColor: '#0f3460',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  reviewName: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
  },
  reviewRating: {
    fontSize: 12,
  },
  reviewComment: {
    color: '#aaa',
    fontSize: 13,
    lineHeight: 20,
  },
});
