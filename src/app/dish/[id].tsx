import { router, Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { DishPicture } from '@/components/dish-picture';
import { Colors, FontSize, Spacing } from '@/constants/theme';
import { findMenuItem } from '@/data/menu';
import { formatPrice } from '@/utils/format';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const dish = findMenuItem(id);

  if (!dish) {
    return (
      <View style={styles.notFound}>
        <Stack.Screen options={{ title: 'Dish' }} />
        <Text style={styles.text}>Dish not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: dish.name }} />
      <View style={styles.picture}>
        <DishPicture emoji={dish.emoji} size={220} />
      </View>
      <Text style={styles.name}>{dish.name}</Text>
      <Text style={styles.price}>{formatPrice(dish.price)}</Text>
      <Text style={styles.meta}>
        {dish.category} · Ready in {dish.prepMinutes} min
      </Text>
      <Text style={styles.text}>{dish.description}</Text>
      <View style={styles.button}>
        <BigButton title="Book a table" onPress={() => router.push('/book')} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: Spacing.l,
    gap: Spacing.s,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  picture: {
    alignItems: 'center',
    marginBottom: Spacing.m,
  },
  name: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
    color: Colors.text,
  },
  price: {
    fontSize: FontSize.large,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  meta: {
    fontSize: FontSize.body,
    color: Colors.textSecondary,
  },
  text: {
    fontSize: FontSize.body,
    color: Colors.text,
    lineHeight: 26,
  },
  button: {
    marginTop: Spacing.l,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
