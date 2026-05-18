import { View, Text, ScrollView } from 'react-native';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={{ padding: 24, backgroundColor: '#fff' }}>
      <Text style={{ fontSize: 32, fontWeight: '700', marginBottom: 16 }}>Visual Virality</Text>
      <Text style={{ fontSize: 16, lineHeight: 24, marginBottom: 24 }}>
        Southern Vietnamese learning with audio, lessons, flashcards, and tone practice.
      </Text>
      <Link href="/onboarding/welcome" style={{ marginBottom: 16 }}>
        <Text style={{ color: '#047857', fontSize: 18 }}>Start onboarding</Text>
      </Link>
      <Link href="/levels" style={{ marginBottom: 16 }}>
        <Text style={{ color: '#047857', fontSize: 18 }}>Browse lessons</Text>
      </Link>
      <Link href="/flashcards" style={{ marginBottom: 16 }}>
        <Text style={{ color: '#047857', fontSize: 18 }}>Review flashcards</Text>
      </Link>
    </ScrollView>
  );
}
