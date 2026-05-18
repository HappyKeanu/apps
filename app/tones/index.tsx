import { View, Text } from 'react-native';

export default function TonePracticeScreen() {
  return (
    <View style={{ flex: 1, padding: 24, backgroundColor: '#FFFFFF' }}>
      <Text style={{ fontSize: 26, fontWeight: '700' }}>Tone Practice</Text>
      <Text style={{ marginTop: 12, fontSize: 16, color: '#475569' }}>
        Practice Southern Vietnamese tones with minimal pairs and listening drills.
      </Text>
    </View>
  );
}
