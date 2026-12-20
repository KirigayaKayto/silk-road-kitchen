import { StyleSheet, Text, TextInput, View } from 'react-native';

import { Colors, FontSize, MIN_BUTTON_HEIGHT, Spacing } from '@/constants/theme';

type Props = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string; // shown in red under the field
  keyboardType?: 'default' | 'phone-pad';
};

// A large text field with a label above it and an error message under it.
export function TextField({ label, value, onChangeText, placeholder, error, keyboardType = 'default' }: Props) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.textSecondary}
        keyboardType={keyboardType}
        style={[styles.input, error ? styles.inputError : null]}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: Spacing.xs,
  },
  label: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
    color: Colors.text,
  },
  input: {
    minHeight: MIN_BUTTON_HEIGHT,
    borderWidth: 2,
    borderColor: Colors.border,
    borderRadius: 12,
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.m,
    fontSize: FontSize.body,
    color: Colors.text,
  },
  inputError: {
    borderColor: Colors.danger,
  },
  error: {
    fontSize: FontSize.small + 1,
    color: Colors.danger,
    fontWeight: '600',
  },
});
