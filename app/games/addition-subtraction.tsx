import { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TextInput, Pressable, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { LinearGradient } from 'expo-linear-gradient';

export default function AdditionSubtractionGame() {
  const router = useRouter();
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [operation, setOperation] = useState<'+' | '-'>('+');
  const [userAnswer, setUserAnswer] = useState('');
  const [result, setResult] = useState<{ correct: boolean; message: string } | null>(null);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const fadeAnim = useState(new Animated.Value(0))[0];

  const generateQuestion = () => {
    const n1 = Math.floor(Math.random() * 90) + 10;
    const n2 = Math.floor(Math.random() * 90) + 10;
    const op = Math.random() > 0.5 ? '+' : '-';
    
    setNum1(n1);
    setNum2(n2);
    setOperation(op);
    setUserAnswer('');
    setResult(null);
    
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 0,
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  const handleSubmit = () => {
    const correctAnswer = operation === '+' ? num1 + num2 : num1 - num2;
    const userAnswerNum = parseInt(userAnswer);
    
    if (isNaN(userAnswerNum)) {
      setResult({ correct: false, message: 'Vui lòng nhập số!' });
      return;
    }

    const isCorrect = userAnswerNum === correctAnswer;
    setAttempts(attempts + 1);
    
    if (isCorrect) {
      setScore(score + 1);
      setResult({ 
        correct: true, 
        message: `🎉 Chính xác! ${num1} ${operation} ${num2} = ${correctAnswer}` 
      });
    } else {
      setResult({ 
        correct: false, 
        message: `❌ Sai rồi! Đáp án đúng là ${correctAnswer}` 
      });
    }

    Animated.spring(fadeAnim, {
      toValue: 1,
      useNativeDriver: true,
      friction: 5,
    }).start();
  };

  const handleNextQuestion = () => {
    generateQuestion();
  };

  return (
    <ThemedView style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.background}
      >
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backButtonText}>← Quay lại</Text>
          </Pressable>
          <View style={styles.scoreContainer}>
            <Text style={styles.scoreText}>Điểm: {score}/{attempts}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>Cộng Trừ 2 Chữ Số</Text>
          
          <View style={styles.questionCard}>
            <Text style={styles.question}>
              {num1} {operation} {num2} = ?
            </Text>
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={userAnswer}
              onChangeText={setUserAnswer}
              keyboardType="numeric"
              placeholder="Nhập đáp án"
              placeholderTextColor="#999"
              maxLength={3}
            />
          </View>

          {!result ? (
            <Pressable style={styles.submitButton} onPress={handleSubmit}>
              <Text style={styles.submitButtonText}>Submit</Text>
            </Pressable>
          ) : (
            <Animated.View 
              style={[
                styles.resultContainer,
                { opacity: fadeAnim }
              ]}
            >
              <View style={[
                styles.resultCard,
                result.correct ? styles.correctCard : styles.incorrectCard
              ]}>
                <Text style={styles.resultMessage}>{result.message}</Text>
                <Pressable 
                  style={styles.nextButton} 
                  onPress={handleNextQuestion}
                >
                  <Text style={styles.nextButtonText}>Câu tiếp theo →</Text>
                </Pressable>
              </View>
            </Animated.View>
          )}
        </View>
      </LinearGradient>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  scoreContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  scoreText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    paddingBottom: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 40,
  },
  questionCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 24,
    padding: 40,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  question: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 24,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 16,
    padding: 20,
    fontSize: 24,
    textAlign: 'center',
    fontWeight: '600',
    color: '#333',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  submitButton: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  submitButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#667eea',
  },
  resultContainer: {
    marginTop: 20,
  },
  resultCard: {
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  correctCard: {
    backgroundColor: '#4ade80',
  },
  incorrectCard: {
    backgroundColor: '#f87171',
  },
  resultMessage: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 16,
  },
  nextButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  nextButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
});
