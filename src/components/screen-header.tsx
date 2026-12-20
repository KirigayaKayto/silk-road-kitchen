import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors, FontSize, MIN_BUTTON_HEIGHT, Spacing } from '@/constants/theme';

type Props = {
  back?: string; // name of the screen we return to, e.g. "Menu"
  title?: string;
};

// The top bar of the screens above the tabs: "‹ Home          Book a table"
export function ScreenHeader({ back, title }: Props) {
  const insets = useSafeAreaInsets();

  function goBack() {
    // After a page reload there is no screen to return to.
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  return (
    <View style={[styles.bar, { paddingTop: insets.top }]}>
      {back ? (
        <Pressable accessibilityRole="button" accessibilityLabel={`Back to ${back}`} onPress={goBack} style={styles.back}>
          <Text style={styles.backText}>‹ {back}</Text>
        </Pressable>
      ) : (
        <View style={styles.back} />
      )}
      {title ? (
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.m,
    paddingHorizontal: Spacing.m,
    backgroundColor: Colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  back: {
    minHeight: MIN_BUTTON_HEIGHT,
    justifyContent: 'center',
    paddingRight: Spacing.m,
    flexShrink: 1,
  },
  backText: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  title: {
    fontSize: FontSize.large,
    fontWeight: 'bold',
    color: Colors.text,
  },
});
