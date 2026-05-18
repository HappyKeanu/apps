import { View, Text, ScrollView, Pressable } from 'react-native';
import { Link } from 'expo-router';

const levels = [
  { id: 'a1', title: 'A1 Beginner', description: 'Basic survival Vietnamese.' },
  { id: 'a2', title: 'A2 Beginner Plus', description: 'Everyday phrases and vocabulary.' }
];

export default function LevelsScreen() {
  return (
    <ScrollView contentContainerStyle={{ padding: 24, backgroundColor: '#FAFAFA' }}>
      <Text style={{ fontSize: 28, fontWeight: '700', marginBottom: 16 }}>Choose a level</Text>
      {levels.map((level) => (
        <Link key={level.id} href={`/levels/${level.id}`} style={{ marginBottom: 16 }}>
          <Pressable style={{ padding: 18, borderRadius: 16, backgroundColor: '#FFFFFF', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 }}>
            <Text style={{ fontSize: 20, fontWeight: '700', marginBottom: 8 }}>{level.title}</Text>
            <Text style={{ fontSize: 15, color: '#475569' }}>{level.description}</Text>
          </Pressable>
        </Link>
      ))}
    </ScrollView>
  );
}
