import { View, Text } from 'react-native';

export default function ProgressScreen() {
  return (
    <View style={{ flex: 1, padding: 24, backgroundColor: '#FFFFFF' }}>
      <Text style={{ fontSize: 26, fontWeight: '700' }}>Progress</Text>
      <Text style={{ marginTop: 12, fontSize: 16, color: '#475569' }}>
        Track completed lessons, daily review streaks, and tone practice progress.
      </Text>
    </View>
  );
}
