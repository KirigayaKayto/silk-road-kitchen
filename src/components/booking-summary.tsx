import { StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Spacing } from '@/constants/theme';
import { formatDate } from '@/utils/time';

type Props = {
  title: string;
  date: string;
  time: string;
  guests: number;
  tableNumber: number;
};

// A green box: "✅ Table 6 is free" / "Fri 25 Dec at 19:00 · 4 guests · Table 6"
export function BookingSummary({ title, date, time, guests, tableNumber }: Props) {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.text}>
        {formatDate(date)} at {time}
      </Text>
      <Text style={styles.text}>
        {guests} {guests === 1 ? 'guest' : 'guests'} · Table {tableNumber}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#E7F3EC',
    borderColor: Colors.success,
    borderWidth: 2,
    borderRadius: 14,
    padding: Spacing.m,
    gap: Spacing.xs,
  },
  title: {
    fontSize: FontSize.large,
    fontWeight: 'bold',
    color: Colors.success,
  },
  text: {
    fontSize: FontSize.body,
    color: Colors.text,
  },
});
