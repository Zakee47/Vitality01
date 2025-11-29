import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ChatBubble } from '@/components/health';
import { useHealthStore, getHealthContext } from '@/stores/healthStore';

const healthResponses: Record<string, string> = {
  'vo2': `To improve your VO2 Max, the key is consistent cardio training that challenges your cardiovascular system. Here's how you can focus your efforts:

- **High-Intensity Interval Training (HIIT)**: Short bursts of maximum effort followed by brief recovery periods. Think sprints or tough intervals on a bike.

- **Tempo Runs/Threshold Training**: Sustained efforts at a challenging but manageable pace, often for 20-40 minutes.

- **Long Steady-State Cardio**: Regular runs, cycles, or swims at a moderate intensity for 45+ minutes help build your aerobic base.

Aim for 3-4 cardio sessions per week, mixing these approaches for best results!`,

  'sleep': `Better sleep is foundational for recovery and performance. Here are science-backed tips:

- **Consistent Schedule**: Go to bed and wake up at the same time daily, even on weekends.

- **Wind-Down Routine**: Start relaxing 1-2 hours before bed. Dim lights, avoid screens, try reading or gentle stretching.

- **Optimize Environment**: Keep your room cool (65-68°F), dark, and quiet. Consider blackout curtains.

- **Limit Caffeine**: Avoid caffeine 8-10 hours before bedtime.

- **Exercise Timing**: Finish intense workouts at least 3 hours before sleep.

Based on your current sleep of 4.7 hours, aim to gradually increase to 7-8 hours!`,

  'stress': `Managing stress is crucial for overall health and recovery. Try these techniques:

- **Breathing Exercises**: Try 4-7-8 breathing - inhale 4 seconds, hold 7, exhale 8. Do this 3-4 times when stressed.

- **Movement Breaks**: Short walks or stretches every hour can significantly reduce stress hormones.

- **Mindfulness**: Even 5-10 minutes of meditation daily can lower cortisol levels.

- **Nature Time**: Spending time outdoors, even briefly, has proven stress-reducing effects.

- **Sleep Priority**: Good sleep is your best stress buffer. Aim for 7-8 hours.

Your current stress level looks manageable, but these habits will help keep it that way!`,

  'recovery': `Great question about recovery! Here are key strategies:

- **Nutrition Timing**: Eat protein and carbs within 30-60 minutes post-workout for optimal recovery.

- **Hydration**: Aim for at least 8 glasses of water daily, more if you're active.

- **Sleep**: This is when your body truly repairs. Prioritize 7-9 hours of quality sleep.

- **Active Recovery**: Light movement like walking or gentle yoga on rest days promotes blood flow.

- **Rest Days**: Don't skip them! Your muscles grow and strengthen during rest, not during workouts.

Your recovery score of 77% is solid - keep up the good habits!`,

  'nutrition': `For optimal nutrition, focus on these principles:

- **Protein**: Aim for 1.6-2.2g per kg of body weight for muscle maintenance and growth.

- **Whole Foods**: Prioritize vegetables, lean proteins, whole grains, and healthy fats.

- **Meal Timing**: Spread protein intake across the day for better absorption.

- **Hydration**: Water is essential for every metabolic process. Aim for 2-3 liters daily.

- **Pre/Post Workout**: Light carbs before, protein + carbs after exercise.

You're doing well on your calorie goals - keep tracking to stay consistent!`,

  'default': `That's a great question about your health journey! Here's what I'd recommend:

Based on your current metrics, you're doing well overall. Your recovery is at 77% which is solid, and your energy levels are high at 88%.

A few key areas to focus on:
- **Sleep**: At 4.7 hours, this could use improvement. Aim for 7-8 hours.
- **Nutrition**: You're on track with your calorie goals. Keep it up!
- **Activity**: Your strain level shows you're being active. Great job!

Would you like specific advice on any of these areas? Just ask about sleep, nutrition, fitness, or stress management!`
};

function getHealthResponse(message: string, context: any): string {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('vo2') || lowerMessage.includes('cardio') || lowerMessage.includes('endurance')) {
    return healthResponses['vo2'];
  }
  if (lowerMessage.includes('sleep') || lowerMessage.includes('rest') || lowerMessage.includes('tired')) {
    return healthResponses['sleep'].replace('4.7 hours', `${context.metrics.sleepHours.toFixed(1)} hours`);
  }
  if (lowerMessage.includes('stress') || lowerMessage.includes('anxious') || lowerMessage.includes('relax')) {
    return healthResponses['stress'];
  }
  if (lowerMessage.includes('recover') || lowerMessage.includes('rest day') || lowerMessage.includes('muscle')) {
    return healthResponses['recovery'].replace('77%', `${context.metrics.recovery}%`);
  }
  if (lowerMessage.includes('eat') || lowerMessage.includes('food') || lowerMessage.includes('nutrition') || lowerMessage.includes('diet') || lowerMessage.includes('calorie') || lowerMessage.includes('protein')) {
    return healthResponses['nutrition'];
  }
  
  return healthResponses['default']
    .replace('77%', `${context.metrics.recovery}%`)
    .replace('88%', `${context.metrics.energyLevel}%`)
    .replace('4.7 hours', `${context.metrics.sleepHours.toFixed(1)} hours`);
}

export default function ChatScreen() {
  const { currentChat, addChatMessage, clearCurrentChat, chatSessions, profile } = useHealthStore();
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [currentChat]);

  const sendMessage = async () => {
    if (!message.trim() || isLoading) return;

    const userMessage = message.trim();
    setMessage('');
    
    addChatMessage({
      role: 'user',
      content: userMessage,
    });

    setIsLoading(true);

    setTimeout(() => {
      const healthContext = getHealthContext();
      const response = getHealthResponse(userMessage, healthContext);
      
      addChatMessage({
        role: 'assistant',
        content: response,
      });
      
      setIsLoading(false);
    }, 1000);
  };

  const suggestedQuestions = [
    "How do I improve my VO2 Max?",
    "What should I eat for recovery?",
    "How can I sleep better?",
    "Tips to reduce stress",
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.historyButton}
          onPress={() => setShowHistory(!showHistory)}
        >
          <Ionicons name="time-outline" size={24} color="#1a1a1a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AI Health Coach</Text>
        <TouchableOpacity onPress={clearCurrentChat}>
          <Ionicons name="add-outline" size={28} color="#1a1a1a" />
        </TouchableOpacity>
      </View>

      {showHistory ? (
        <View style={styles.historyContainer}>
          <View style={styles.historyHeader}>
            <Text style={styles.historyTitle}>Chat History</Text>
            <TouchableOpacity onPress={() => setShowHistory(false)}>
              <Ionicons name="close" size={24} color="#1a1a1a" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity 
            style={styles.newChatButton}
            onPress={() => {
              clearCurrentChat();
              setShowHistory(false);
            }}
          >
            <Text style={styles.newChatText}>Start new chat</Text>
            <Ionicons name="create-outline" size={20} color="#1a1a1a" />
          </TouchableOpacity>
          <ScrollView style={styles.historyList}>
            {chatSessions.map((session) => (
              <TouchableOpacity key={session.id} style={styles.historyItem}>
                <Text style={styles.historyDate}>
                  {new Date(session.createdAt).toLocaleDateString()}
                </Text>
                <Text style={styles.historyItemTitle}>{session.title}</Text>
              </TouchableOpacity>
            ))}
            {chatSessions.length === 0 && (
              <Text style={styles.emptyHistory}>No previous chats</Text>
            )}
          </ScrollView>
        </View>
      ) : (
        <>
          <ScrollView
            ref={scrollViewRef}
            style={styles.chatContainer}
            contentContainerStyle={styles.chatContent}
            showsVerticalScrollIndicator={false}
          >
            {currentChat.length === 0 ? (
              <View style={styles.welcomeContainer}>
                <View style={styles.welcomeIcon}>
                  <Text style={styles.welcomeEmoji}>🧘</Text>
                </View>
                <Text style={styles.welcomeTitle}>
                  Hi{profile.name ? `, ${profile.name}` : ''}!
                </Text>
                <Text style={styles.welcomeSubtitle}>
                  I'm your AI health coach. Ask me anything about fitness, nutrition, sleep, or overall wellbeing.
                </Text>
                <View style={styles.suggestionsContainer}>
                  <Text style={styles.suggestionsTitle}>Try asking:</Text>
                  {suggestedQuestions.map((question, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.suggestionButton}
                      onPress={() => setMessage(question)}
                    >
                      <Text style={styles.suggestionText}>{question}</Text>
                      <Ionicons name="arrow-forward" size={16} color="#3B82F6" />
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ) : (
              currentChat.map((msg) => (
                <ChatBubble key={msg.id} message={msg} />
              ))
            )}
            {isLoading && (
              <View style={styles.loadingContainer}>
                <View style={styles.loadingBubble}>
                  <ActivityIndicator size="small" color="#6B7280" />
                  <Text style={styles.loadingText}>Thinking...</Text>
                </View>
              </View>
            )}
          </ScrollView>

          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={100}
          >
            <View style={styles.inputContainer}>
              <TouchableOpacity style={styles.attachButton}>
                <Ionicons name="add" size={24} color="#6B7280" />
              </TouchableOpacity>
              <TextInput
                style={styles.input}
                placeholder="Ask HealthAI anything..."
                placeholderTextColor="#9CA3AF"
                value={message}
                onChangeText={setMessage}
                multiline
                maxLength={500}
              />
              <TouchableOpacity
                style={[styles.sendButton, (!message.trim() || isLoading) && styles.sendButtonDisabled]}
                onPress={sendMessage}
                disabled={!message.trim() || isLoading}
              >
                <Ionicons name="send" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  historyButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  historyContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  historyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  newChatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    paddingVertical: 16,
    borderRadius: 16,
    marginBottom: 20,
    gap: 8,
  },
  newChatText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  historyList: {
    flex: 1,
  },
  historyItem: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  historyDate: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  historyItemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  emptyHistory: {
    textAlign: 'center',
    color: '#9CA3AF',
    marginTop: 40,
  },
  chatContainer: {
    flex: 1,
  },
  chatContent: {
    padding: 20,
    paddingBottom: 100,
  },
  welcomeContainer: {
    alignItems: 'center',
    paddingTop: 40,
  },
  welcomeIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#EBF5FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  welcomeEmoji: {
    fontSize: 40,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  suggestionsContainer: {
    width: '100%',
  },
  suggestionsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 12,
  },
  suggestionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  suggestionText: {
    fontSize: 15,
    color: '#1a1a1a',
  },
  loadingContainer: {
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  loadingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    gap: 8,
  },
  loadingText: {
    fontSize: 14,
    color: '#6B7280',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    gap: 8,
  },
  attachButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
    maxHeight: 100,
    color: '#1a1a1a',
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#D1D5DB',
  },
});
