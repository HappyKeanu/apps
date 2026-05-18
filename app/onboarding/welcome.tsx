import { View, Text, Button } from 'react-native';
import { Link } from 'expo-router';

export default function WelcomeScreen() {
  return (
    <View style={{ flex: 1, padding: 24, backgroundColor: '#F8FAFC' }}>
      <Text style={{ fontSize: 28, fontWeight: '700', marginBottom: 16 }}>Welcome to Saigon Speak</Text>
      <Text style={{ fontSize: 16, lineHeight: 24, marginBottom: 24 }}>
        Learn Southern Vietnamese with native audio, tone drills, flashcards, and structured lessons.
      </Text>
      <Link href="/onboarding/accent-selection">
        <Text style={{ color: '#0f766e', fontSize: 18 }}>Choose your accent preference</Text>
      </Link>
    </View>
  );
}
