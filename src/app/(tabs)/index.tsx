import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BigButton } from '@/components/big-button';
import { Colors, FontSize, Spacing } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.name}>Silk Road Kitchen</Text>

        {/* Picture: replaced by a real photo of the restaurant later. */}
        <View style={styles.banner}>
          <Text style={styles.bannerEmoji}>🍲</Text>
          <Text style={styles.bannerText}>Plov, lagman and samsa from the tandoor</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.infoLine}>🕚 Open daily 11:00–23:00</Text>
          <Text style={styles.infoLine}>📍 Amir Temur street 15, Tashkent</Text>
          <Text style={styles.hint}>
            Book a table and order your plov in advance — it will be ready when you arrive.
          </Text>
        </View>

        <View style={styles.buttons}>
          <BigButton title="Book a table" onPress={() => router.push('/book')} />
          <BigButton title="View menu" variant="outline" onPress={() => router.navigate('/menu')} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.l,
    gap: Spacing.l,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  name: {
    fontSize: FontSize.title + 4,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
    marginTop: Spacing.m,
  },
  banner: {
    backgroundColor: Colors.primary,
    borderRadius: 20,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.m,
  },
  bannerEmoji: {
    fontSize: 88,
  },
  bannerText: {
    color: '#FFFFFF',
    fontSize: FontSize.body,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  info: {
    gap: Spacing.s,
  },
  infoLine: {
    fontSize: FontSize.body,
    color: Colors.text,
    fontWeight: '600',
  },
  hint: {
    fontSize: FontSize.body,
    color: Colors.textSecondary,
    marginTop: Spacing.s,
  },
  buttons: {
    gap: Spacing.m,
  },
});
