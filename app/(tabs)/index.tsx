import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Layout } from '@/constants/Layout';

const CATEGORIES = [
  { id: '1', label: 'Tecnología', icon: 'phone-portrait-outline' },
  { id: '2', label: 'Ropa',       icon: 'shirt-outline' },
  { id: '3', label: 'Hogar',      icon: 'home-outline' },
  { id: '4', label: 'Deportes',   icon: 'bicycle-outline' },
  { id: '5', label: 'Juguetes',   icon: 'game-controller-outline' },
  { id: '6', label: 'Autos',      icon: 'car-outline' },
] as const;

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>MercadoApp</Text>
          <TouchableOpacity style={styles.notifButton}>
            <Ionicons name="notifications-outline" size={24} color={Colors.text.primary} />
          </TouchableOpacity>
        </View>

        {/* Search bar */}
        <TouchableOpacity
          style={styles.searchBar}
          activeOpacity={0.8}
          onPress={() => router.push('/search')}
        >
          <Ionicons name="search-outline" size={18} color={Colors.text.secondary} />
          <Text style={styles.searchPlaceholder}>Buscar productos...</Text>
        </TouchableOpacity>

        {/* Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>Ofertas del día</Text>
          <Text style={styles.bannerSub}>Hasta 50% de descuento</Text>
        </View>

        {/* Categories */}
        <Text style={styles.sectionTitle}>Categorías</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesRow}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity key={cat.id} style={styles.categoryItem}>
              <View style={styles.categoryIcon}>
                <Ionicons
                  name={cat.icon as React.ComponentProps<typeof Ionicons>['name']}
                  size={26}
                  color={Colors.secondary}
                />
              </View>
              <Text style={styles.categoryLabel}>{cat.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured products placeholder */}
        <Text style={styles.sectionTitle}>Destacados</Text>
        <View style={styles.placeholderGrid}>
          {[1, 2, 3, 4].map((i) => (
            <TouchableOpacity
              key={i}
              style={styles.productCard}
              onPress={() => router.push(`/product/${i}`)}
            >
              <View style={styles.productImage} />
              <Text style={styles.productTitle} numberOfLines={2}>
                Producto de ejemplo {i}
              </Text>
              <Text style={styles.productPrice}>$ {(i * 9999).toLocaleString('es-AR')}</Text>
              <Text style={styles.freeShipping}>Envío gratis</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  scroll: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingBottom: Layout.spacing.xxl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.primary,
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.sm,
  },
  logo: {
    fontSize: Layout.fontSize.xl,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  notifButton: {
    padding: Layout.spacing.xs,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    marginHorizontal: Layout.spacing.md,
    marginVertical: Layout.spacing.sm,
    borderRadius: Layout.borderRadius.full,
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.sm,
    gap: Layout.spacing.sm,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  searchPlaceholder: {
    color: Colors.text.secondary,
    fontSize: Layout.fontSize.md,
  },
  banner: {
    backgroundColor: Colors.secondary,
    marginHorizontal: Layout.spacing.md,
    marginBottom: Layout.spacing.md,
    borderRadius: Layout.borderRadius.lg,
    padding: Layout.spacing.lg,
    alignItems: 'center',
  },
  bannerTitle: {
    color: Colors.text.inverse,
    fontSize: Layout.fontSize.xl,
    fontWeight: 'bold',
  },
  bannerSub: {
    color: Colors.text.inverse,
    fontSize: Layout.fontSize.md,
    marginTop: Layout.spacing.xs,
    opacity: 0.9,
  },
  sectionTitle: {
    fontSize: Layout.fontSize.lg,
    fontWeight: '600',
    color: Colors.text.primary,
    marginHorizontal: Layout.spacing.md,
    marginBottom: Layout.spacing.sm,
    marginTop: Layout.spacing.md,
  },
  categoriesRow: {
    paddingHorizontal: Layout.spacing.md,
    gap: Layout.spacing.md,
  },
  categoryItem: {
    alignItems: 'center',
    gap: Layout.spacing.xs,
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: Layout.borderRadius.full,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
  categoryLabel: {
    fontSize: Layout.fontSize.xs,
    color: Colors.text.secondary,
    textAlign: 'center',
  },
  placeholderGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Layout.spacing.md,
    gap: Layout.spacing.sm,
  },
  productCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.borderRadius.md,
    padding: Layout.spacing.sm,
    width: (Layout.window.width - Layout.spacing.md * 2 - Layout.spacing.sm) / 2,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
  productImage: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: Colors.border,
    borderRadius: Layout.borderRadius.sm,
    marginBottom: Layout.spacing.xs,
  },
  productTitle: {
    fontSize: Layout.fontSize.sm,
    color: Colors.text.primary,
    marginBottom: Layout.spacing.xs,
  },
  productPrice: {
    fontSize: Layout.fontSize.md,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  freeShipping: {
    fontSize: Layout.fontSize.xs,
    color: Colors.success,
    marginTop: Layout.spacing.xs,
  },
});
