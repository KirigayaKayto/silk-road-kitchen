import { router, Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { DishPicture } from '@/components/dish-picture';
import { ScreenHeader } from '@/components/screen-header';
import { Colors, FontSize, Spacing } from '@/constants/theme';
import { findMenuItem } from '@/data/menu';
import { formatPrice } from '@/utils/format';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const dish = findMenuItem(id);

  if (!dish) {
    return (
      <View style={styles.screen}>
        <ScreenHeader back="Menu" />
        <Text style={styles.notFound}>Dish not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: dish.name }} />
      <ScreenHeader back="Menu" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.name}>{dish.name}</Text>
        <DishPicture emoji={dish.emoji} size={220} />
        <Text style={styles.ingredients}>{dish.ingredients}</Text>
        <Text style={styles.price}>{formatPrice(dish.price)}</Text>
        <View style={styles.button}>
          <BigButton
            title="Book a table"
            onPress={() => router.push({ pathname: '/book', params: { from: dish.name } })}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: Spacing.l,
    gap: Spacing.m,
    alignItems: 'center',
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  name: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
  },
  ingredients: {
    fontSize: FontSize.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  price: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  button: {
    width: '100%',
    marginTop: Spacing.s,
  },
  notFound: {
    fontSize: FontSize.body,
    color: Colors.text,
    textAlign: 'center',
    padding: Spacing.l,
  },
});
