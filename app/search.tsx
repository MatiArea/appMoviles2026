import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';
import { Layout } from '@/constants/Layout';

export default function SearchResultsScreen() {
  const { query } = useLocalSearchParams<{ query?: string }>();

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <View style={styles.container}>
        <Text style={styles.placeholder}>
          {query != null ? `Resultados para "${query}"` : 'Ingresá un término de búsqueda'}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Layout.spacing.md },
  placeholder: { fontSize: Layout.fontSize.md, color: Colors.text.secondary, textAlign: 'center' },
});
