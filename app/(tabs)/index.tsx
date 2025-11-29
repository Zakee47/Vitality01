import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CircularProgress, MetricCard, ProgressBar } from '@/components/health';
import { useHealthStore } from '@/stores/healthStore';
import { HealthColors } from '@/constants/Colors';

export default function HomeScreen() {
  const { profile, metrics, nutrition, workouts } = useHealthStore();

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  const latestWorkout = workouts[workouts.length - 1];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.dateText}>{today}</Text>
            <Text style={styles.greeting}>Hello{profile.name ? `, ${profile.name}` : ''}!</Text>
          </View>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>
              {profile.name ? profile.name[0].toUpperCase() : 'U'}
            </Text>
          </View>
        </View>

        <View style={styles.statusRow}>
          <View style={styles.statusBadge}>
            <Ionicons name="walk" size={16} color="#22C55E" />
            <Text style={styles.statusText}>Active</Text>
          </View>
          <View style={styles.weatherBadge}>
            <Ionicons name="cloud" size={16} color="#6B7280" />
            <Text style={styles.weatherText}>28°C</Text>
          </View>
        </View>

        <View style={styles.metricsCard}>
          <View style={styles.metricsRow}>
            <View style={styles.metricItem}>
              <CircularProgress
                value={metrics.strain}
                size={90}
                strokeWidth={8}
                color={HealthColors.strain}
                label="Strain"
              />
            </View>
            <View style={styles.metricItem}>
              <CircularProgress
                value={metrics.recovery}
                size={90}
                strokeWidth={8}
                color={HealthColors.recovery}
                label="Recovery"
              />
            </View>
            <View style={styles.metricItem}>
              <CircularProgress
                value={metrics.sleep}
                size={90}
                strokeWidth={8}
                color={HealthColors.sleep}
                label="Sleep"
              />
            </View>
          </View>

          {latestWorkout && (
            <View style={styles.activitySummary}>
              <Text style={styles.activityIcon}>🚶</Text>
              <View style={styles.activityInfo}>
                <Text style={styles.activityTitle}>Steady {latestWorkout.type}</Text>
                <Text style={styles.activityDescription}>
                  That {latestWorkout.distance}km {latestWorkout.type} was a great way to kick off your day, 
                  contributing {Math.round(metrics.strain)}% to your overall Strain.
                </Text>
              </View>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Stress & Energy</Text>
          <View style={styles.stressCard}>
            <View style={styles.stressHeader}>
              <View>
                <View style={styles.stressIndicator}>
                  <View style={[styles.stressStatus, { backgroundColor: '#22C55E' }]} />
                  <Text style={styles.stressLabel}>Today's stress</Text>
                </View>
                <Text style={styles.lastUpdated}>Last updated at 7:54 AM</Text>
              </View>
              <CircularProgress
                value={metrics.stressLevel}
                maxValue={100}
                size={60}
                strokeWidth={6}
                color={HealthColors.stress}
                showValue={true}
                unit=""
              />
            </View>
            <View style={styles.stressStats}>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: HealthColors.stress }]}>{36}</Text>
                <Text style={styles.statLabel}>Highest</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: HealthColors.stress }]}>{6}</Text>
                <Text style={styles.statLabel}>Lowest</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: HealthColors.stress }]}>{11}</Text>
                <Text style={styles.statLabel}>Average</Text>
              </View>
            </View>
            <View style={styles.energyBar}>
              <Ionicons name="flash" size={16} color={HealthColors.strain} />
              <View style={styles.energyProgress}>
                <View style={[styles.energyFill, { width: `${metrics.energyLevel}%` }]} />
              </View>
              <Text style={styles.energyPercent}>{metrics.energyLevel}%</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nutrition</Text>
          <View style={styles.nutritionCard}>
            <View style={styles.nutritionHeader}>
              <Text style={styles.nutritionLabel}>Today's foods</Text>
              <TouchableOpacity>
                <Ionicons name="arrow-forward" size={20} color="#6B7280" />
              </TouchableOpacity>
            </View>
            <View style={styles.macroRow}>
              <View style={styles.macroItem}>
                <Text style={styles.macroEmoji}>🥬</Text>
                <Text style={styles.macroValue}>{nutrition.consumed.protein}g</Text>
              </View>
              <View style={styles.macroItem}>
                <Text style={styles.macroEmoji}>🌾</Text>
                <Text style={styles.macroValue}>{nutrition.consumed.carbs}g</Text>
              </View>
              <View style={styles.macroItem}>
                <Text style={styles.macroEmoji}>🥑</Text>
                <Text style={styles.macroValue}>{nutrition.consumed.fat}g</Text>
              </View>
            </View>
            <ProgressBar
              current={nutrition.consumed.calories}
              total={nutrition.goals.calories}
              color={HealthColors.nutrition}
              label="Calories"
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Health Monitor</Text>
          <View style={styles.vitalsGrid}>
            <MetricCard
              title="RR"
              value={metrics.respiratoryRate}
              unit="rpm"
              status="normal"
              icon="pulse-outline"
              color={HealthColors.heart}
              compact
            />
            <MetricCard
              title="RHR"
              value={metrics.heartRate}
              unit="bpm"
              status="lower"
              icon="heart-outline"
              color={HealthColors.heart}
              compact
            />
            <MetricCard
              title="HRV"
              value={metrics.hrv}
              unit="ms"
              status="normal"
              icon="analytics-outline"
              color={HealthColors.info}
              compact
            />
            <MetricCard
              title="SpO2"
              value={metrics.spo2}
              unit="%"
              status="normal"
              icon="water-outline"
              color={HealthColors.water}
              compact
            />
            <MetricCard
              title="Temp"
              value={metrics.temperature}
              unit="°C"
              status="normal"
              icon="thermometer-outline"
              color={HealthColors.warning}
              compact
            />
            <MetricCard
              title="Sleep"
              value={`${Math.floor(metrics.sleepHours)}h ${Math.round((metrics.sleepHours % 1) * 60)}m`}
              status="lower"
              icon="moon-outline"
              color={HealthColors.sleep}
              compact
            />
          </View>
        </View>
      </ScrollView>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  dateText: {
    fontSize: 16,
    color: '#1a1a1a',
    fontWeight: '600',
  },
  greeting: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  statusRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 12,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  statusText: {
    fontSize: 14,
    color: '#22C55E',
    fontWeight: '500',
  },
  weatherBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  weatherText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  metricsCard: {
    margin: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  metricItem: {
    alignItems: 'center',
  },
  activitySummary: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 12,
    gap: 12,
  },
  activityIcon: {
    fontSize: 24,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  activityDescription: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  stressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  stressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  stressIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stressStatus: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  stressLabel: {
    fontSize: 14,
    color: '#1a1a1a',
    fontWeight: '500',
  },
  lastUpdated: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 4,
    marginLeft: 16,
  },
  stressStats: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: 24,
    marginBottom: 16,
  },
  statItem: {
    alignItems: 'flex-start',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  energyBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    padding: 12,
    gap: 8,
  },
  energyProgress: {
    flex: 1,
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  energyFill: {
    height: '100%',
    backgroundColor: '#22C55E',
    borderRadius: 4,
  },
  energyPercent: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  nutritionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  nutritionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  nutritionLabel: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  macroRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    marginBottom: 16,
  },
  macroItem: {
    alignItems: 'center',
    gap: 4,
  },
  macroEmoji: {
    fontSize: 20,
  },
  macroValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  vitalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
});
