import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Layout } from '@/constants/Layout';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Image placeholder */}
        <View style={styles.imageContainer} />

        <View style={styles.body}>
          <Text style={styles.title}>Producto de ejemplo #{id}</Text>

          <View style={styles.ratingRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Ionicons key={star} name="star" size={14} color={Colors.warning} />
            ))}
            <Text style={styles.ratingCount}>(128 opiniones)</Text>
          </View>

          <Text style={styles.price}>$ {(Number(id) * 9999).toLocaleString('es-AR')}</Text>
          <Text style={styles.originalPrice}>$ {(Number(id) * 12000).toLocaleString('es-AR')}</Text>
          <Text style={styles.discount}>17% OFF</Text>

          <Text style={styles.shipping}>
            <Ionicons name="checkmark-circle" size={14} color={Colors.success} /> Envío gratis
          </Text>

          <TouchableOpacity
            style={styles.addToCart}
            onPress={() => router.push('/cart')}
          >
            <Text style={styles.addToCartText}>Agregar al carrito</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buyNow}>
            <Text style={styles.buyNowText}>Comprar ahora</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.surface },
  content: { paddingBottom: Layout.spacing.xxl },
  imageContainer: {
    width: '100%',
    height: 300,
    backgroundColor: Colors.border,
  },
  body: {
    padding: Layout.spacing.md,
  },
  title: {
    fontSize: Layout.fontSize.lg,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: Layout.spacing.sm,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginBottom: Layout.spacing.sm,
  },
  ratingCount: {
    fontSize: Layout.fontSize.xs,
    color: Colors.text.secondary,
    marginLeft: Layout.spacing.xs,
  },
  price: {
    fontSize: Layout.fontSize.xxl,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  originalPrice: {
    fontSize: Layout.fontSize.sm,
    color: Colors.text.secondary,
    textDecorationLine: 'line-through',
  },
  discount: {
    fontSize: Layout.fontSize.sm,
    color: Colors.success,
    fontWeight: '600',
    marginBottom: Layout.spacing.sm,
  },
  shipping: {
    fontSize: Layout.fontSize.sm,
    color: Colors.success,
    marginBottom: Layout.spacing.lg,
  },
  addToCart: {
    backgroundColor: Colors.primary,
    borderRadius: Layout.borderRadius.full,
    paddingVertical: Layout.spacing.md,
    alignItems: 'center',
    marginBottom: Layout.spacing.sm,
  },
  addToCartText: {
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  buyNow: {
    backgroundColor: Colors.secondary,
    borderRadius: Layout.borderRadius.full,
    paddingVertical: Layout.spacing.md,
    alignItems: 'center',
  },
  buyNowText: {
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
    color: Colors.text.inverse,
  },
});
