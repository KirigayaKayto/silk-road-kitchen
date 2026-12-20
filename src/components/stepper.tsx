import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, MIN_SMALL_BUTTON_SIZE, Spacing } from '@/constants/theme';

type Props = {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  label: string; // for screen readers, e.g. "guests" or "Plov"
};

// "−  4  +" with large round buttons.
export function Stepper({ value, min, max, onChange, label }: Props) {
  return (
    <View style={styles.row}>
      <StepButton
        sign="−"
        disabled={value <= min}
        accessibilityLabel={`One less ${label}`}
        onPress={() => onChange(value - 1)}
      />
      <Text style={styles.value} accessibilityLabel={`${value} ${label}`}>
        {value}
      </Text>
      <StepButton
        sign="+"
        disabled={value >= max}
        accessibilityLabel={`One more ${label}`}
        onPress={() => onChange(value + 1)}
      />
    </View>
  );
}

type StepButtonProps = {
  sign: string;
  disabled: boolean;
  accessibilityLabel: string;
  onPress: () => void;
};

function StepButton({ sign, disabled, accessibilityLabel, onPress }: StepButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed, disabled && styles.disabled]}>
      <Text style={[styles.sign, disabled && styles.signDisabled]}>{sign}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.s,
  },
  button: {
    width: MIN_SMALL_BUTTON_SIZE,
    height: MIN_SMALL_BUTTON_SIZE,
    borderRadius: MIN_SMALL_BUTTON_SIZE / 2,
    borderWidth: 2,
    borderColor: Colors.primary,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    backgroundColor: Colors.border,
  },
  disabled: {
    borderColor: Colors.disabled,
  },
  sign: {
    fontSize: 26,
    fontWeight: 'bold',
    color: Colors.primary,
    lineHeight: 30,
  },
  signDisabled: {
    color: Colors.disabled,
  },
  value: {
    minWidth: 40,
    textAlign: 'center',
    fontSize: FontSize.large,
    fontWeight: 'bold',
    color: Colors.text,
  },
});
