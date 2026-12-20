import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { ChoiceChip } from '@/components/choice-chip';
import { ChoiceField } from '@/components/choice-field';
import { ScreenHeader } from '@/components/screen-header';
import { Stepper } from '@/components/stepper';
import { TextField } from '@/components/text-field';
import { Colors, FontSize, MIN_BUTTON_HEIGHT, Spacing } from '@/constants/theme';
import { OTHER_BOOKINGS } from '@/data/other-bookings';
import { MAX_GUESTS } from '@/data/tables';
import { findFreeTable, suggestOtherTimes } from '@/services/booking-service';
import { useBookings } from '@/state/bookings-context';
import { bookingTimes, dayLabel, formatDate, nextDays } from '@/utils/time';

const DAYS = nextDays(7);

// The first day that still has times to book (today may be too late).
const FIRST_DAY = DAYS.find((day) => bookingTimes(day).length > 0) ?? DAYS[1];

// Keep the chosen time if the day has it, otherwise take 19:00 or the first time.
function timeForDay(day: string, wanted: string): string {
  const times = bookingTimes(day);
  if (times.includes(wanted)) return wanted;
  if (times.includes('19:00')) return '19:00';
  return times[0] ?? '';
}

export default function BookScreen() {
  // The screen that opened this one, for the back link: "‹ Home", "‹ Plov".
  const { from } = useLocalSearchParams<{ from?: string }>();
  const { bookings: myBookings } = useBookings();
  const [date, setDate] = useState(FIRST_DAY);
  const [time, setTime] = useState(timeForDay(FIRST_DAY, '19:00'));
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [openField, setOpenField] = useState<'date' | 'time' | null>(null);
  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  // Set when no table is free: the other times we suggest.
  const [suggestions, setSuggestions] = useState<string[] | null>(null);

  const times = bookingTimes(date);

  function chooseDate(day: string) {
    setDate(day);
    setTime(timeForDay(day, time));
    setOpenField(null);
    setSuggestions(null);
  }

  function chooseTime(newTime: string) {
    setTime(newTime);
    setOpenField(null);
    setSuggestions(null);
  }

  function toggleField(field: 'date' | 'time') {
    setOpenField(openField === field ? null : field);
  }

  function chooseGuests(count: number) {
    setGuests(count);
    setSuggestions(null);
  }

  function checkAvailability() {
    // 1. Check the name and the phone.
    const digits = phone.replace(/\D/g, '');
    const newNameError = name.trim() === '' ? 'Please type your name.' : '';
    const newPhoneError = digits.length < 9 ? 'Please type your phone number (at least 9 digits).' : '';
    setNameError(newNameError);
    setPhoneError(newPhoneError);
    if (newNameError || newPhoneError) return;

    // 2. Ask the booking service for a free table (sequence diagram).
    //    Other guests' bookings and this guest's own bookings both take tables.
    const bookings = [...OTHER_BOOKINGS, ...myBookings];
    const table = findFreeTable(date, time, guests, bookings);

    if (table) {
      // [table found]: go on to the pre-order.
      setSuggestions(null);
      router.push({
        pathname: '/preorder',
        params: {
          date,
          time,
          guests: String(guests),
          table: String(table.number),
          name: name.trim(),
          phone: phone.trim(),
        },
      });
    } else {
      // [no free table]: suggest other times on the same day.
      setSuggestions(suggestOtherTimes(date, time, guests, bookings));
    }
  }

  return (
    <View style={styles.screen}>
      <ScreenHeader back={from ?? 'Home'} title="Book a table" />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <ChoiceField
          label="Date"
          value={formatDate(date)}
          open={openField === 'date'}
          onToggle={() => toggleField('date')}>
          {DAYS.map((day) => (
            <ChoiceChip key={day} label={dayLabel(day)} selected={day === date} onPress={() => chooseDate(day)} />
          ))}
        </ChoiceField>

        <ChoiceField
          label="Time"
          value={time || '--:--'}
          open={openField === 'time'}
          onToggle={() => toggleField('time')}>
          {times.map((t) => (
            <ChoiceChip key={t} label={t} selected={t === time} onPress={() => chooseTime(t)} />
          ))}
        </ChoiceField>
        {times.length === 0 && (
          <Text style={styles.text}>No more times today. Please choose another day.</Text>
        )}

        <View style={styles.guests}>
          <Text style={styles.section}>Guests</Text>
          <Stepper value={guests} min={1} max={MAX_GUESTS} onChange={chooseGuests} label="guests" />
        </View>
        {guests === MAX_GUESTS && (
          <Text style={styles.hint}>More than {MAX_GUESTS} guests? Call us: +998 71 200 00 00</Text>
        )}

        <TextField label="Full name" value={name} onChangeText={setName} placeholder="e.g. Aziz" error={nameError} />
        <TextField
          label="Phone number"
          value={phone}
          onChangeText={setPhone}
          placeholder="e.g. +998 90 123 45 67"
          keyboardType="phone-pad"
          error={phoneError}
        />

        {suggestions !== null && (
          <View style={styles.noTable} accessibilityLiveRegion="polite">
            <Text style={styles.noTableTitle}>
              No free table for {guests} on {formatDate(date)} at {time}.
            </Text>
            {suggestions.length > 0 ? (
              <>
                <Text style={styles.text}>These times are free — tap one:</Text>
                <View style={styles.wrap}>
                  {suggestions.map((t) => (
                    <ChoiceChip key={t} label={t} selected={false} onPress={() => chooseTime(t)} />
                  ))}
                </View>
              </>
            ) : (
              <Text style={styles.text}>This day is full. Please choose another day.</Text>
            )}
          </View>
        )}

        <View style={styles.button}>
          <BigButton title="Check availability" onPress={checkAvailability} disabled={times.length === 0} />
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
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  section: {
    fontSize: FontSize.large,
    fontWeight: 'bold',
    color: Colors.text,
  },
  guests: {
    minHeight: MIN_BUTTON_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.s,
  },
  text: {
    fontSize: FontSize.body,
    color: Colors.text,
  },
  hint: {
    fontSize: FontSize.body,
    color: Colors.textSecondary,
  },
  noTable: {
    backgroundColor: '#FDECEA',
    borderColor: Colors.danger,
    borderWidth: 2,
    borderRadius: 14,
    padding: Spacing.m,
    gap: Spacing.s,
  },
  noTableTitle: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
    color: Colors.danger,
  },
  button: {
    marginTop: Spacing.s,
    marginBottom: Spacing.xl,
  },
});
