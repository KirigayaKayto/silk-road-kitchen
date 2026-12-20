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
          accessibilityLabel={`${item.name}, ${item.ingredients}, ${formatPrice(item.price)}`}
          onPress={() => router.push({ pathname: '/dish/[id]', params: { id: item.id } })}
          style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
          <DishPicture emoji={item.emoji} size={80} />
          <View style={styles.rowText}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.ingredients}>{item.ingredients}</Text>
            <Text style={styles.price}>{formatPrice(item.price)}</Text>
          </View>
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
    paddingBottom: Spacing.xs,
    paddingRight: Spacing.l,
    alignSelf: 'flex-start',
    borderBottomWidth: 2,
    borderBottomColor: Colors.text,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.m,
    paddingVertical: Spacing.m,
    borderBottomWidth: 1,
    borderBottomColor: Colors.disabled,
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
});
