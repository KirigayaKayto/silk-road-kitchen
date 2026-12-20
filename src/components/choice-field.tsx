import { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, MIN_BUTTON_HEIGHT, Spacing } from '@/constants/theme';

type Props = {
  label: string; // "Date"
  value: string; // "Fri 25 Dec"
  open: boolean;
  onToggle: () => void;
  children: ReactNode; // the choices, shown only when open
};

// One line "Date    Fri 25 Dec ▾"; tapping it opens the choices below.
export function ChoiceField({ label, value, open, onToggle, children }: Props) {
  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${value}`}
        accessibilityState={{ expanded: open }}
        onPress={onToggle}
        style={styles.line}>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.valueBox}>
          <Text style={styles.value}>
            {value} {open ? '▴' : '▾'}
          </Text>
        </View>
      </Pressable>
      {open && <View style={styles.choices}>{children}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  line: {
    minHeight: MIN_BUTTON_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.m,
  },
  label: {
    fontSize: FontSize.large,
    fontWeight: 'bold',
    color: Colors.text,
  },
  valueBox: {
    minWidth: 160,
    borderBottomWidth: 2,
    borderBottomColor: Colors.text,
    paddingBottom: Spacing.xs,
  },
  value: {
    fontSize: FontSize.large,
    color: Colors.text,
    textAlign: 'center',
  },
  choices: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.s,
    paddingVertical: Spacing.s,
  },
});
