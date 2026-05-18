import { View, Text } from 'react-native';

export default function SettingsScreen() {
  return (
    <View style={{ flex: 1, padding: 24, backgroundColor: '#FFFFFF' }}>
      <Text style={{ fontSize: 26, fontWeight: '700' }}>Settings</Text>
      <Text style={{ marginTop: 12, fontSize: 16, color: '#475569' }}>
        Choose your accent, download audio, and manage review preferences.
      </Text>
    </View>
  );
}
