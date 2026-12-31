import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { Link } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PREVIEWS } from '../components/previews';
import { colors, fonts, spacing } from '../constants';

export default function PreviewsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{
        padding: spacing.lg,
        paddingTop: insets.top + spacing.xl,
      }}
    >
      {Object.keys(PREVIEWS).map((name) => (
        <Link key={name} href={`/previews/${name}`} asChild>
          <Pressable style={styles.row}>
            <Text style={styles.label}>{name}</Text>
          </Pressable>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  row: {
    paddingVertical: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 17,
    color: colors.text,
  },
});
