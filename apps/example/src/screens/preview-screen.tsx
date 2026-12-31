import { StyleSheet, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import type { TrayAnimationPreset } from 'morphlet';

import { PREVIEWS } from '../components/previews';
import { colors } from '../constants';

export default function PreviewScreen() {
  const { name, preset } = useLocalSearchParams<{
    name: string;
    preset?: TrayAnimationPreset;
  }>();
  const Preview = PREVIEWS[name];

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      {Preview && <Preview preset={preset} />}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
