import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ChatBubble } from '@/components/health';
import { useHealthStore, getHealthContext } from '@/stores/healthStore';
import { NothingColors, HealthColors } from '@/constants/Colors';


const fallbackResponses: Record<string, string> = {
  'vo2': `To improve your VO2 Max, the key is consistent cardio training:

- High-Intensity Interval Training (HIIT)
- Tempo Runs/Threshold Training
- Long Steady-State Cardio

Aim for 3-4 cardio sessions per week!`,

  'sleep': `Better sleep is foundational for recovery:

- Consistent Schedule
- Wind-Down Routine
- Optimize Environment
- Limit Caffeine

Aim for 7-8 hours of quality sleep!`,

  'default': `Great question about your health! Key areas to focus on:

- Sleep: Aim for 7-8 hours
- Activity: Mix of cardio and strength
- Recovery: Don't skip rest days

What would you like specific advice on?`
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

function generateFollowUpQuestions(chatHistory: any[]): string[] {
  // Extract all previous messages to understand what's been discussed
  const allText = chatHistory.map(msg => msg.content.toLowerCase()).join(' ');
  
  // Count conversation depth
  const conversationDepth = chatHistory.length;
  
  // Determine primary topics discussed
  const hasSleep = allText.includes('sleep') || allText.includes('rest') || allText.includes('deep sleep') || allText.includes('rem');
  const hasWorkout = allText.includes('workout') || allText.includes('exercise') || allText.includes('fitness') || allText.includes('training');
  const hasStress = allText.includes('stress') || allText.includes('anxiety') || allText.includes('relaxation');
  const hasEnergy = allText.includes('energy') || allText.includes('fatigue') || allText.includes('tired');
  const hasHeart = allText.includes('heart') || allText.includes('hrv') || allText.includes('heart rate') || allText.includes('vitals');
  const hasRecovery = allText.includes('recovery') || allText.includes('strain') || allText.includes('rest day');
  const hasNutrition = allText.includes('nutrition') || allText.includes('diet') || allText.includes('calories');
  
  // Create a pool of contextual questions
  const sleepQuestions = [
    "What's affecting my sleep quality?",
    "How can I get more deep sleep?",
    "Why is my REM sleep declining?",
    "What's the best time for me to sleep?",
    "How can I maintain consistent sleep?",
    "Should I take any supplements for sleep?",
    "What patterns do I see in my worst sleep nights?"
  ];
  
  const workoutQuestions = [
    "Am I exercising enough?",
    "What should I focus on next week?",
    "Which workout types suit me best?",
    "How should I structure my training week?",
    "What's my optimal workout duration?",
    "Should I increase workout intensity?",
    "How can I prevent workout burnout?"
  ];
  
  const stressQuestions = [
    "How can I reduce my stress?",
    "What activities lower my stress levels?",
    "When during the day is my stress highest?",
    "How does stress impact my sleep?",
    "What are my biggest stress triggers?",
    "Should I try meditation or breathing exercises?",
    "How can I manage stress with my schedule?"
  ];
  
  const recoveryQuestions = [
    "How's my overall recovery looking?",
    "Should I increase my rest days?",
    "What's the relationship between my workouts and recovery?",
    "How can I improve my strain-to-recovery ratio?",
    "What recovery activities do you recommend?",
    "Am I pushing too hard?",
    "How does sleep impact my recovery?"
  ];
  
  const heartQuestions = [
    "Is my heart health improving?",
    "What can I do to improve my vitals?",
    "Why is my resting heart rate changing?",
    "What does my HRV tell me about my fitness?",
    "Should I be concerned about my heart rate variability?",
    "How can I optimize my cardiovascular health?",
    "What's a healthy resting heart rate for me?"
  ];
  
  const generalQuestions = [
    "What's my biggest health priority?",
    "Which metric should I focus on?",
    "Tell me more about my trends",
    "What am I doing well with my health?",
    "Where should I prioritize improvements?",
    "How do my metrics compare to healthy ranges?",
    "What changes would have the most impact?"
  ];
  
  // Select questions based on conversation depth and topics
  const selectedQuestions = new Set<string>();
  
  // Early conversations: general and broad topics
  if (conversationDepth <= 4) {
    if (hasSleep) selectedQuestions.add(sleepQuestions[Math.floor(Math.random() * 3)]);
    if (hasWorkout) selectedQuestions.add(workoutQuestions[Math.floor(Math.random() * 3)]);
    if (!selectedQuestions.size) selectedQuestions.add(generalQuestions[Math.floor(Math.random() * 3)]);
  }
  
  // Mid conversations: deeper topic exploration
  if (conversationDepth > 4 && conversationDepth <= 10) {
    if (hasSleep) selectedQuestions.add(sleepQuestions[2 + Math.floor(Math.random() * 3)]);
    if (hasWorkout) selectedQuestions.add(workoutQuestions[2 + Math.floor(Math.random() * 3)]);
    if (hasStress) selectedQuestions.add(stressQuestions[Math.floor(Math.random() * 3)]);
    if (hasEnergy) selectedQuestions.add(generalQuestions[Math.floor(Math.random() * 2)]);
    if (!selectedQuestions.size) selectedQuestions.add(generalQuestions[3 + Math.floor(Math.random() * 3)]);
  }
  
  // Deep conversations: advanced insights
  if (conversationDepth > 10) {
    if (hasSleep) selectedQuestions.add(sleepQuestions[4 + Math.floor(Math.random() * 3)]);
    if (hasWorkout) selectedQuestions.add(workoutQuestions[4 + Math.floor(Math.random() * 3)]);
    if (hasRecovery) selectedQuestions.add(recoveryQuestions[Math.floor(Math.random() * recoveryQuestions.length)]);
    if (hasHeart) selectedQuestions.add(heartQuestions[Math.floor(Math.random() * heartQuestions.length)]);
    if (hasStress) selectedQuestions.add(stressQuestions[3 + Math.floor(Math.random() * 4)]);
    if (!selectedQuestions.size) selectedQuestions.add(generalQuestions[5 + Math.floor(Math.random() * 2)]);
  }
  
  // Ensure we have at least 2 questions
  while (selectedQuestions.size < 2) {
    const allQuestions = [...sleepQuestions, ...workoutQuestions, ...stressQuestions, ...generalQuestions, ...recoveryQuestions, ...heartQuestions];
    selectedQuestions.add(allQuestions[Math.floor(Math.random() * allQuestions.length)]);
  }
  
  return Array.from(selectedQuestions).slice(0, 2);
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

      console.log('Calling API...');

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: chatHistory,
          healthContext: healthContext,
        }),
      });

      console.log('API response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API error response:', errorText);
        throw new Error(`API request failed: ${response.status}`);
      }

      const data = await response.json();
      
      addChatMessage({
        role: 'assistant',
        content: data.response,
      });
    } catch (error) {
      console.error('API error:', error);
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
    "How is my sleep quality trending?",
    "Am I getting enough deep sleep?",
    "How can I improve my workout routine?",
    "Analyze my health data this week",
  ];

  const handleSuggestedQuestion = async (question: string) => {
    if (isLoading) return;
    
    setMessage(question);
    
    addChatMessage({
      role: 'user',
      content: question,
    });

    setIsLoading(true);

    try {
      const healthContext = getHealthContext();
      
      const chatHistory = currentChat.map(msg => ({
        role: msg.role,
        content: msg.content
      }));
      chatHistory.push({ role: 'user', content: question });

      console.log('Calling API...');

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: chatHistory,
          healthContext: healthContext,
        }),
      });

      console.log('API response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API error response:', errorText);
        throw new Error(`API request failed: ${response.status}`);
      }

      const data = await response.json();
      
      addChatMessage({
        role: 'assistant',
        content: data.response,
      });
    } catch (error) {
      console.error('API error:', error);
      const fallbackResponse = getFallbackResponse(question);
      addChatMessage({
        role: 'assistant',
        content: fallbackResponse,
      });
    } finally {
      setIsLoading(false);
      setMessage('');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.headerButton}
          onPress={() => setShowHistory(!showHistory)}
        >
          <Ionicons name="time-outline" size={22} color={NothingColors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AI COACH</Text>
        <TouchableOpacity style={styles.headerButton} onPress={clearCurrentChat}>
          <Ionicons name="add-outline" size={26} color={NothingColors.text} />
        </TouchableOpacity>
      </View>

      {showHistory ? (
        <View style={styles.historyContainer}>
          <View style={styles.historyHeader}>
            <Text style={styles.historyTitle}>Chat History</Text>
            <TouchableOpacity onPress={() => setShowHistory(false)}>
              <Ionicons name="close" size={24} color={NothingColors.text} />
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
            <Ionicons name="create-outline" size={18} color={NothingColors.text} />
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
                  <View style={styles.dotGrid}>
                    {[...Array(9)].map((_, i) => (
                      <View key={i} style={[styles.gridDot, i === 4 && styles.gridDotActive]} />
                    ))}
                  </View>
                </View>
                <Text style={styles.welcomeTitle}>
                  Hi{profile.name ? `, ${profile.name}` : ''}
                </Text>
                <Text style={styles.welcomeSubtitle}>
                  I'm your AI health coach. Ask me about fitness, sleep, or stress management.
                </Text>
                <View style={styles.suggestionsContainer}>
                  <Text style={styles.suggestionsTitle}>TRY ASKING</Text>
                  {suggestedQuestions.map((question, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.suggestionButton}
                      onPress={() => handleSuggestedQuestion(question)}
                    >
                      <Text style={styles.suggestionText}>{question}</Text>
                      <Ionicons name="arrow-forward" size={16} color={NothingColors.accent} />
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
                  <View style={styles.loadingDots}>
                    {[0, 1, 2].map((i) => (
                      <View key={i} style={styles.loadingDot} />
                    ))}
                  </View>
                </View>
              </View>
            )}
          </ScrollView>

          {currentChat.length > 0 && !isLoading && (
            <View style={styles.followUpContainer}>
              {generateFollowUpQuestions(currentChat).map((question, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.followUpButton}
                  onPress={() => handleSuggestedQuestion(question)}
                >
                  <Text style={styles.followUpText}>{question}</Text>
                  <Ionicons name="arrow-forward" size={14} color={NothingColors.accent} />
                </TouchableOpacity>
              ))}
            </View>
          )}

          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={100}
          >
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Ask anything..."
                placeholderTextColor={NothingColors.textMuted}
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
                <Ionicons name="arrow-up" size={20} color={NothingColors.background} />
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
    backgroundColor: NothingColors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: NothingColors.border,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: NothingColors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  headerTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: NothingColors.text,
    letterSpacing: 2,
  },
  historyContainer: {
    flex: 1,
    padding: 20,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  historyTitle: {
    fontSize: 22,
    fontWeight: '300',
    color: NothingColors.text,
  },
  newChatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: NothingColors.card,
    paddingVertical: 14,
    borderRadius: 14,
    marginBottom: 20,
    gap: 8,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  newChatText: {
    fontSize: 15,
    fontWeight: '500',
    color: NothingColors.text,
  },
  historyList: {
    flex: 1,
  },
  historyItem: {
    backgroundColor: NothingColors.card,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  historyDate: {
    fontSize: 11,
    color: NothingColors.textMuted,
    marginBottom: 4,
    fontFamily: 'monospace',
  },
  historyItemTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: NothingColors.text,
  },
  emptyHistory: {
    textAlign: 'center',
    color: NothingColors.textMuted,
    marginTop: 40,
    fontSize: 14,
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
    borderRadius: 20,
    backgroundColor: NothingColors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  dotGrid: {
    width: 36,
    height: 36,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  gridDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: NothingColors.textMuted,
  },
  gridDotActive: {
    backgroundColor: NothingColors.accent,
  },
  welcomeTitle: {
    fontSize: 26,
    fontWeight: '300',
    color: NothingColors.text,
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: NothingColors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  suggestionsContainer: {
    width: '100%',
  },
  suggestionsTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: NothingColors.textSecondary,
    marginBottom: 12,
    letterSpacing: 1,
  },
  suggestionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: NothingColors.card,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  suggestionText: {
    fontSize: 14,
    color: NothingColors.text,
  },
  loadingContainer: {
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  loadingBubble: {
    backgroundColor: NothingColors.card,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  loadingDots: {
    flexDirection: 'row',
    gap: 6,
  },
  loadingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: NothingColors.textMuted,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: NothingColors.border,
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: NothingColors.card,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 12,
    fontSize: 15,
    maxHeight: 100,
    color: NothingColors.text,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: NothingColors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: NothingColors.cardSecondary,
  },
  followUpContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: NothingColors.border,
  },
  followUpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: NothingColors.card,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  followUpText: {
    fontSize: 13,
    color: NothingColors.text,
    flex: 1,
  },
});
