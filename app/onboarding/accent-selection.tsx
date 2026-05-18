import { View, Text, Pressable } from 'react-native';
import { Link } from 'expo-router';

export default function AccentSelectionScreen() {
  return (
    <View style={{ flex: 1, padding: 24, backgroundColor: '#FFFFFF' }}>
      <Text style={{ fontSize: 26, fontWeight: '700', marginBottom: 16 }}>Accent selection</Text>
      <Text style={{ fontSize: 16, marginBottom: 24 }}>
        Southern Vietnamese (Saigon accent) is the current learning mode. Northern accent will appear later.
      </Text>
      <View style={{ gap: 12 }}>
        <Pressable style={{ padding: 18, backgroundColor: '#DCFCE7', borderRadius: 12 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#064E3B' }}>Southern Vietnamese</Text>
          <Text style={{ marginTop: 8, color: '#065F46' }}>Enabled now</Text>
        </Pressable>
        <Pressable style={{ padding: 18, backgroundColor: '#F3F4F6', borderRadius: 12 }} disabled>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#6B7280' }}>Northern Vietnamese</Text>
          <Text style={{ marginTop: 8, color: '#9CA3AF' }}>Coming soon</Text>
        </Pressable>
      </View>
      <Link href="/levels" style={{ marginTop: 32 }}>
        <Text style={{ color: '#0f766e', fontSize: 18 }}>Continue to lessons</Text>
      </Link>
    </View>
  );
}
