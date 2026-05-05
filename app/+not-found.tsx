import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Link, Stack } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Layout } from '@/constants/Layout';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Página no encontrada' }} />
      <View style={styles.container}>
        <Text style={styles.code}>404</Text>
        <Text style={styles.message}>Esta página no existe</Text>
        <Link href="/" asChild>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Volver al inicio</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
    padding: Layout.spacing.lg,
  },
  code: {
    fontSize: Layout.fontSize.display,
    fontWeight: 'bold',
    color: Colors.text.disabled,
  },
  message: {
    fontSize: Layout.fontSize.lg,
    color: Colors.text.secondary,
    marginBottom: Layout.spacing.xl,
  },
  button: {
    backgroundColor: Colors.secondary,
    borderRadius: Layout.borderRadius.full,
    paddingVertical: Layout.spacing.sm,
    paddingHorizontal: Layout.spacing.xl,
  },
  buttonText: {
    color: Colors.text.inverse,
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
  },
});
