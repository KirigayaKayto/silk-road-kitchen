import { Pressable, StyleSheet, Text } from 'react-native';

import { Colors, FontSize, MIN_BUTTON_HEIGHT, Spacing } from '@/constants/theme';

type Props = {
  title: string;
  onPress: () => void;
  // "filled" is the main action of a screen, "outline" is a second action.
  variant?: 'filled' | 'outline';
  disabled?: boolean;
};

// A large rounded button: at least 56 px high, 18 pt bold text.
export function BigButton({ title, onPress, variant = 'filled', disabled = false }: Props) {
  const filled = variant === 'filled';
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        filled ? styles.filled : styles.outline,
        pressed && (filled ? styles.filledPressed : styles.outlinePressed),
        disabled && styles.disabled,
      ]}>
      <Text style={[styles.text, filled ? styles.filledText : styles.outlineText]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: MIN_BUTTON_HEIGHT,
    borderRadius: 14,
    paddingHorizontal: Spacing.l,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  filled: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filledPressed: {
    backgroundColor: Colors.primaryDark,
    borderColor: Colors.primaryDark,
  },
  outline: {
    backgroundColor: Colors.card,
    borderColor: Colors.primary,
  },
  outlinePressed: {
    backgroundColor: Colors.border,
  },
  disabled: {
    backgroundColor: Colors.disabled,
    borderColor: Colors.disabled,
  },
  text: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
  filledText: {
    color: '#FFFFFF',
  },
  outlineText: {
    color: Colors.primary,
  },
});
