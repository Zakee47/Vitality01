import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FoodEntry } from '@/types/health';

interface FoodCardProps {
  food: FoodEntry;
  onPress?: () => void;
}

export function FoodCard({ food, onPress }: FoodCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return '#22C55E';
    if (score >= 60) return '#8B5CF6';
    if (score >= 40) return '#F59E0B';
    return '#EF4444';
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.imageContainer}>
        {food.imageUri ? (
          <Image source={{ uri: food.imageUri }} style={styles.image} />
        ) : (
          <View style={styles.placeholderImage}>
            <Ionicons name="restaurant-outline" size={24} color="#9CA3AF" />
          </View>
        )}
      </View>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>{food.name}</Text>
          <Text style={styles.time}>{formatTime(food.timestamp)}</Text>
        </View>
        <View style={styles.nutrients}>
          <Text style={styles.calories}>{food.calories} kcal</Text>
          <View style={styles.macros}>
            <Text style={styles.macro}>
              <Text style={[styles.macroValue, { color: '#EF4444' }]}>{food.protein}g</Text> P
            </Text>
            <Text style={styles.macro}>
              <Text style={[styles.macroValue, { color: '#F59E0B' }]}>{food.carbs}g</Text> C
            </Text>
            <Text style={styles.macro}>
              <Text style={[styles.macroValue, { color: '#3B82F6' }]}>{food.fat}g</Text> F
            </Text>
          </View>
        </View>
        <View style={styles.scoreRow}>
          <Text style={styles.scoreLabel}>Nutrition Score</Text>
          <View style={styles.scoreContainer}>
            <Text style={[styles.scoreValue, { color: getScoreColor(food.nutritionScore) }]}>
              {food.nutritionScore}/100
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  imageContainer: {
    height: 120,
    backgroundColor: '#F3F4F6',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    flex: 1,
    marginRight: 8,
  },
  time: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  nutrients: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  calories: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  macros: {
    flexDirection: 'row',
    gap: 12,
  },
  macro: {
    fontSize: 12,
    color: '#6B7280',
  },
  macroValue: {
    fontWeight: '600',
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  scoreLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scoreValue: {
    fontSize: 14,
    fontWeight: '700',
  },
});
