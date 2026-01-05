import { StyleSheet, View, Text, Pressable, ScrollView } from 'react-native';
import { Link } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { LinearGradient } from 'expo-linear-gradient';

const games = [
  { id: '1', title: 'Cộng Trừ 2 Chữ Số', emoji: '🧮', route: '/games/addition-subtraction', color: ['#667eea', '#764ba2'] },
  { id: '2', title: 'Nhân Chia', emoji: '✖️', route: '/games/multiplication', color: ['#f093fb', '#f5576c'] },
  { id: '3', title: 'So Sánh Số', emoji: '⚖️', route: '/games/comparison', color: ['#4facfe', '#00f2fe'] },
  { id: '4', title: 'Đếm Nhanh', emoji: '⚡', route: '/games/counting', color: ['#43e97b', '#38f9d7'] },
  { id: '5', title: 'Ghép Số', emoji: '🔢', route: '/games/matching', color: ['#fa709a', '#fee140'] },
  { id: '6', title: 'Đố Vui', emoji: '🎯', route: '/games/quiz', color: ['#30cfd0', '#330867'] },
];

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>🎮 Math Games</ThemedText>
        <ThemedText style={styles.headerSubtitle}>Chọn một trò chơi để bắt đầu!</ThemedText>
      </View>
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.grid}>
          {games.map((game) => (
            <Link key={game.id} href={game.route} asChild>
              <Pressable style={styles.cardWrapper}>
                <LinearGradient
                  colors={game.color}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.card}
                >
                  <Text style={styles.emoji}>{game.emoji}</Text>
                  <Text style={styles.cardTitle}>{game.title}</Text>
                </LinearGradient>
              </Pressable>
            </Link>
          ))}
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 24,
    backgroundColor: '#1a1a2e',
  },
  headerTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#a8a8a8',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  cardWrapper: {
    width: '48%',
    aspectRatio: 1,
    marginBottom: 16,
  },
  card: {
    flex: 1,
    borderRadius: 24,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  emoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
});
