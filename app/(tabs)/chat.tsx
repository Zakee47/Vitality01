import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ChatBubble } from '@/components/health';
import { useHealthStore, getHealthContext } from '@/stores/healthStore';

const API_BASE_URL = 'https://304f23ab-b9ed-4b4b-9995-643e1e194e68-00-2t1failkd459g.spock.replit.dev';

const fallbackResponses: Record<string, string> = {
  'vo2': `To improve your VO2 Max, the key is consistent cardio training that challenges your cardiovascular system:

- **High-Intensity Interval Training (HIIT)**: Short bursts of maximum effort followed by brief recovery periods.
- **Tempo Runs/Threshold Training**: Sustained efforts at a challenging but manageable pace for 20-40 minutes.
- **Long Steady-State Cardio**: Regular runs, cycles, or swims at moderate intensity for 45+ minutes.

Aim for 3-4 cardio sessions per week, mixing these approaches for best results!`,

  'sleep': `Better sleep is foundational for recovery and performance:

- **Consistent Schedule**: Go to bed and wake up at the same time daily.
- **Wind-Down Routine**: Start relaxing 1-2 hours before bed.
- **Optimize Environment**: Keep your room cool (65-68°F), dark, and quiet.
- **Limit Caffeine**: Avoid caffeine 8-10 hours before bedtime.

Aim to gradually increase to 7-8 hours of quality sleep!`,

  'default': `That's a great question about your health journey! Here are some key areas to focus on:

- **Sleep**: Aim for 7-8 hours of quality sleep each night.
- **Nutrition**: Stay on track with your calorie and macro goals.
- **Activity**: Keep being active with a mix of cardio and strength training.
- **Recovery**: Don't forget rest days - your body needs them!

Would you like specific advice on any of these areas?`
};

function getFallbackResponse(message: string): string {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('vo2') || lowerMessage.includes('cardio') || lowerMessage.includes('endurance')) {
    return fallbackResponses['vo2'];
  }
  if (lowerMessage.includes('sleep') || lowerMessage.includes('rest') || lowerMessage.includes('tired')) {
    return fallbackResponses['sleep'];
  }
  
  return fallbackResponses['default'];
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

    try {
      const healthContext = getHealthContext();
      
      const chatHistory = currentChat.map(msg => ({
        role: msg.role,
        content: msg.content
      }));
      chatHistory.push({ role: 'user', content: userMessage });

      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: chatHistory,
          healthContext: healthContext,
        }),
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      
      addChatMessage({
        role: 'assistant',
        content: data.response,
      });
    } catch (error) {
      console.log('API error, using fallback response');
      const fallbackResponse = getFallbackResponse(userMessage);
      addChatMessage({
        role: 'assistant',
        content: fallbackResponse,
      });
    } finally {
      setIsLoading(false);
    }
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
                  I'm your AI health coach powered by OpenAI. Ask me anything about fitness, nutrition, sleep, or overall wellbeing.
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
