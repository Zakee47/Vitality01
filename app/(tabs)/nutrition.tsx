import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, TextInput, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NutritionRing, ProgressBar, FoodCard, Button } from '@/components/health';
import { useHealthStore } from '@/stores/healthStore';
import { HealthColors } from '@/constants/Colors';

export default function NutritionScreen() {
  const { nutrition, addFoodEntry, updateWater } = useHealthStore();
  const [showAddFood, setShowAddFood] = useState(false);
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fat, setFat] = useState('');

  const today = new Date().toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
  });

  const caloriesLeft = nutrition.goals.calories - nutrition.consumed.calories;
  const proteinLeft = nutrition.goals.protein - nutrition.consumed.protein;
  const carbsLeft = nutrition.goals.carbs - nutrition.consumed.carbs;
  const fatLeft = nutrition.goals.fat - nutrition.consumed.fat;

  const nutritionScore = Math.round(
    ((nutrition.consumed.protein / nutrition.goals.protein) * 0.3 +
      (nutrition.consumed.carbs / nutrition.goals.carbs) * 0.3 +
      (nutrition.consumed.fat / nutrition.goals.fat) * 0.2 +
      (nutrition.consumed.calories / nutrition.goals.calories) * 0.2) * 100
  );

  const handleAddFood = () => {
    if (foodName && calories) {
      addFoodEntry({
        name: foodName,
        calories: parseInt(calories) || 0,
        protein: parseInt(protein) || 0,
        carbs: parseInt(carbs) || 0,
        fat: parseInt(fat) || 0,
        nutritionScore: Math.floor(Math.random() * 40) + 60,
      });
      setFoodName('');
      setCalories('');
      setProtein('');
      setCarbs('');
      setFat('');
      setShowAddFood(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            <Ionicons name="chevron-back" size={24} color="#1a1a1a" />
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>Nutrition</Text>
            <Text style={styles.headerDate}>Today, {today}</Text>
          </View>
          <TouchableOpacity>
            <Ionicons name="ellipsis-horizontal" size={24} color="#1a1a1a" />
          </TouchableOpacity>
        </View>

        <View style={styles.ringSection}>
          <NutritionRing score={Math.min(nutritionScore, 100)} size={220} />
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="text-outline" size={20} color="#6B7280" />
            <Text style={styles.actionLabel}>Describe</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => setShowAddFood(true)}
          >
            <Ionicons name="camera-outline" size={20} color="#6B7280" />
            <Text style={styles.actionLabel}>Capture</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="search-outline" size={20} color="#6B7280" />
            <Text style={styles.actionLabel}>Search</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Food Quality</Text>
            <Text style={styles.statValue}>{Math.min(nutritionScore, 100)}</Text>
            <Text style={[styles.statStatus, { color: HealthColors.success }]}>
              {nutritionScore >= 80 ? 'Optimal' : nutritionScore >= 60 ? 'Good' : 'Fair'}
            </Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Water</Text>
            <Text style={styles.statValue}>{nutrition.waterMl}ml</Text>
            <View style={styles.waterActions}>
              <TouchableOpacity 
                style={styles.waterButton}
                onPress={() => updateWater(250)}
              >
                <Text style={styles.waterButtonText}>+250ml</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Foods</Text>
            <Text style={styles.sectionSubtitle}>
              {nutrition.foods.length} foods logged
            </Text>
          </View>
          {nutrition.foods.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Goals</Text>
            <TouchableOpacity>
              <Ionicons name="arrow-forward" size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>
          <View style={styles.goalsCard}>
            <ProgressBar
              current={nutrition.consumed.calories}
              total={nutrition.goals.calories}
              color={HealthColors.nutrition}
              label="Calories"
            />
            <View style={styles.goalsSpacer} />
            <View style={styles.macrosGrid}>
              <View style={styles.macroGoal}>
                <View style={[styles.macroIcon, { backgroundColor: '#FEE2E2' }]}>
                  <Text>🍖</Text>
                </View>
                <View>
                  <Text style={styles.macroLabel}>Fat</Text>
                  <Text style={styles.macroValue}>{Math.max(0, fatLeft)}g left</Text>
                </View>
              </View>
              <View style={styles.macroGoal}>
                <View style={[styles.macroIcon, { backgroundColor: '#FEF3C7' }]}>
                  <Text>🌾</Text>
                </View>
                <View>
                  <Text style={styles.macroLabel}>Carbs</Text>
                  <Text style={styles.macroValue}>{Math.max(0, carbsLeft)}g left</Text>
                </View>
              </View>
              <View style={styles.macroGoal}>
                <View style={[styles.macroIcon, { backgroundColor: '#DBEAFE' }]}>
                  <Text>🥩</Text>
                </View>
                <View>
                  <Text style={styles.macroLabel}>Protein</Text>
                  <Text style={styles.macroValue}>{Math.max(0, proteinLeft)}g left</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity 
        style={styles.fab}
        onPress={() => setShowAddFood(true)}
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </TouchableOpacity>

      <Modal
        visible={showAddFood}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowAddFood(false)}
      >
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalOverlay}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Food</Text>
              <TouchableOpacity onPress={() => setShowAddFood(false)}>
                <Ionicons name="close" size={24} color="#1a1a1a" />
              </TouchableOpacity>
            </View>
            
            <TextInput
              style={styles.input}
              placeholder="Food name"
              value={foodName}
              onChangeText={setFoodName}
            />
            <TextInput
              style={styles.input}
              placeholder="Calories"
              value={calories}
              onChangeText={setCalories}
              keyboardType="numeric"
            />
            <View style={styles.inputRow}>
              <TextInput
                style={[styles.input, styles.inputSmall]}
                placeholder="Protein (g)"
                value={protein}
                onChangeText={setProtein}
                keyboardType="numeric"
              />
              <TextInput
                style={[styles.input, styles.inputSmall]}
                placeholder="Carbs (g)"
                value={carbs}
                onChangeText={setCarbs}
                keyboardType="numeric"
              />
              <TextInput
                style={[styles.input, styles.inputSmall]}
                placeholder="Fat (g)"
                value={fat}
                onChangeText={setFat}
                keyboardType="numeric"
              />
            </View>
            
            <Button
              title="Add Food"
              onPress={handleAddFood}
              disabled={!foodName || !calories}
            />
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  backButton: {
    padding: 4,
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  headerDate: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  ringSection: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  actionButton: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  actionLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  statStatus: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
  },
  waterActions: {
    marginTop: 8,
  },
  waterButton: {
    backgroundColor: '#EBF5FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  waterButtonText: {
    fontSize: 12,
    color: '#3B82F6',
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  goalsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  goalsSpacer: {
    height: 16,
  },
  macrosGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  macroGoal: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  macroIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  macroLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  macroValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  fab: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#1a1a1a',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  input: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 12,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
  },
  inputSmall: {
    flex: 1,
  },
});
