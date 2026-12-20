import { Pressable, StyleSheet, Text } from 'react-native';

import { Colors, FontSize, MIN_SMALL_BUTTON_SIZE, Spacing } from '@/constants/theme';

type Props = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

// A large button that can be selected, for dates and times.
export function ChoiceChip({ label, selected, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [styles.chip, selected && styles.selected, pressed && !selected && styles.pressed]}>
      <Text style={[styles.text, selected && styles.selectedText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: MIN_SMALL_BUTTON_SIZE,
    minWidth: 76,
    paddingHorizontal: Spacing.m,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  pressed: {
    backgroundColor: Colors.border,
  },
  text: {
    fontSize: FontSize.body,
    color: Colors.text,
    fontWeight: '600',
  },
  selectedText: {
    color: '#FFFFFF',
  },
});
