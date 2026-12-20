import { router } from 'expo-router';
import { Pressable, SectionList, StyleSheet, Text, View } from 'react-native';

import { DishPicture } from '@/components/dish-picture';
import { Colors, FontSize, Spacing } from '@/constants/theme';
import { MENU } from '@/data/menu';
import { CATEGORIES } from '@/models/menu-item';
import { formatPrice } from '@/utils/format';

// One section per category, in the order of CATEGORIES.
const SECTIONS = CATEGORIES.map((category) => ({
  title: category,
  data: MENU.filter((item) => item.category === category),
}));

export default function MenuScreen() {
  return (
    <SectionList
      sections={SECTIONS}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      stickySectionHeadersEnabled={false}
      renderSectionHeader={({ section }) => <Text style={styles.category}>{section.title}</Text>}
      renderItem={({ item }) => (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${item.name}, ${formatPrice(item.price)}`}
          onPress={() => router.push({ pathname: '/dish/[id]', params: { id: item.id } })}
          style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
          <DishPicture emoji={item.emoji} size={64} />
          <View style={styles.rowText}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.ingredients}>{item.ingredients}</Text>
            <Text style={styles.price}>{formatPrice(item.price)}</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: Spacing.m,
    paddingBottom: Spacing.xl,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  category: {
    fontSize: FontSize.large,
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: Spacing.m,
    marginBottom: Spacing.s,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.m,
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: Spacing.s,
    marginBottom: Spacing.s,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  rowPressed: {
    backgroundColor: Colors.border,
  },
  rowText: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
    color: Colors.text,
  },
  ingredients: {
    fontSize: FontSize.body,
    color: Colors.textSecondary,
  },
  price: {
    fontSize: FontSize.body,
    color: Colors.primary,
    fontWeight: '600',
  },
  chevron: {
    fontSize: 32,
    color: Colors.textSecondary,
    paddingHorizontal: Spacing.s,
  },
});
