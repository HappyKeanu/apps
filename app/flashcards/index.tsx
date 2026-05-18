import { View, Text } from 'react-native';

export default function FlashcardsScreen() {
  return (
    <View style={{ flex: 1, padding: 24, backgroundColor: '#FFFFFF' }}>
      <Text style={{ fontSize: 26, fontWeight: '700' }}>Flashcards</Text>
      <Text style={{ marginTop: 12, fontSize: 16, color: '#475569' }}>
        Review vocabulary with tone-aware flashcards and native Southern audio.
      </Text>
    </View>
  );
}
