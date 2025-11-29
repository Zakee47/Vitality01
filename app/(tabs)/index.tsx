import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CircularProgress, MetricCard } from '@/components/health';
import { useHealthStore } from '@/stores/healthStore';
import { NothingColors, HealthColors } from '@/constants/Colors';

export default function HomeScreen() {
  const { profile, metrics, workouts } = useHealthStore();

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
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
            <Text style={styles.dateText}>{today.toUpperCase()}</Text>
            <Text style={styles.greeting}>Hello{profile.name ? `, ${profile.name}` : ''}</Text>
          </View>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>
              {profile.name ? profile.name[0].toUpperCase() : 'U'}
            </Text>
          </View>
        </View>

        <View style={styles.todayCard}>
          <View style={styles.todayHeader}>
            <Text style={styles.todayTitle}>Today's activities</Text>
            <Ionicons name="ellipsis-horizontal" size={20} color={NothingColors.textSecondary} />
          </View>
          
          <View style={styles.activityRings}>
            <View style={styles.ringContainer}>
              <CircularProgress
                value={metrics.strain}
                size={120}
                strokeWidth={10}
                color={HealthColors.strain}
                label="Strain"
              />
            </View>
            <View style={styles.ringContainer}>
              <CircularProgress
                value={metrics.recovery}
                size={120}
                strokeWidth={10}
                color={HealthColors.recovery}
                label="Recovery"
              />
            </View>
            <View style={styles.ringContainer}>
              <CircularProgress
                value={metrics.sleep}
                size={120}
                strokeWidth={10}
                color={HealthColors.sleep}
                label="Sleep"
              />
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <View style={[styles.statDot, { backgroundColor: HealthColors.strain }]} />
              <Text style={styles.statLabel}>Calories (kcal)</Text>
              <Text style={styles.statValue}>{latestWorkout?.calories || 0}/200</Text>
            </View>
            <View style={styles.statItem}>
              <View style={[styles.statDot, { backgroundColor: NothingColors.textMuted }]} />
              <Text style={styles.statLabel}>Exercise (min)</Text>
              <Text style={styles.statValue}>{latestWorkout?.duration || 0}/30</Text>
            </View>
            <View style={styles.statItem}>
              <View style={[styles.statDot, { backgroundColor: NothingColors.textMuted }]} />
              <Text style={styles.statLabel}>Stand (time)</Text>
              <Text style={styles.statValue}>8/12</Text>
            </View>
          </View>

          <View style={styles.stepsRow}>
            <Ionicons name="walk-outline" size={18} color={NothingColors.text} />
            <Text style={styles.stepsLabel}>Steps</Text>
            <Text style={styles.stepsValue}>2400/4000</Text>
          </View>
        </View>

        <View style={styles.row}>
          <View style={[styles.card, styles.cardHalf]}>
            <Text style={styles.cardTitle}>Custom running coach</Text>
            <Text style={styles.cardSubtitle}>Next run in 1 day</Text>
            <View style={styles.dotProgress}>
              {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                <View 
                  key={i} 
                  style={[
                    styles.dot, 
                    i <= 3 ? styles.dotActive : styles.dotInactive,
                    i === 3 && styles.dotCurrent
                  ]} 
                />
              ))}
            </View>
            <View style={styles.progressLabel}>
              <Text style={styles.progressText}>1/7</Text>
              <Text style={styles.progressText}>7/7</Text>
            </View>
          </View>
          <View style={[styles.card, styles.cardHalf, styles.cardDark]}>
            <View style={styles.pieChart}>
              <View style={styles.pieSlice} />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>STRESS & ENERGY</Text>
          <View style={styles.stressCard}>
            <View style={styles.stressHeader}>
              <View>
                <View style={styles.stressIndicator}>
                  <View style={[styles.stressStatus, { backgroundColor: HealthColors.success }]} />
                  <Text style={styles.stressLabel}>Today's stress</Text>
                </View>
                <Text style={styles.lastUpdated}>Last updated at 7:54 AM</Text>
              </View>
              <CircularProgress
                value={metrics.stressLevel}
                maxValue={100}
                size={60}
                strokeWidth={5}
                color={HealthColors.success}
                showValue={true}
                unit=""
              />
            </View>
            <View style={styles.stressStats}>
              <View style={styles.stressStat}>
                <Text style={[styles.stressValue, { color: HealthColors.strain }]}>36</Text>
                <Text style={styles.stressStatLabel}>Highest</Text>
              </View>
              <View style={styles.stressStat}>
                <Text style={[styles.stressValue, { color: HealthColors.success }]}>6</Text>
                <Text style={styles.stressStatLabel}>Lowest</Text>
              </View>
              <View style={styles.stressStat}>
                <Text style={[styles.stressValue, { color: NothingColors.text }]}>11</Text>
                <Text style={styles.stressStatLabel}>Average</Text>
              </View>
            </View>
            <View style={styles.energyBar}>
              <Ionicons name="flash" size={16} color={HealthColors.warning} />
              <View style={styles.energyTrack}>
                <View style={[styles.energyFill, { width: `${metrics.energyLevel}%` }]} />
              </View>
              <Text style={styles.energyPercent}>{metrics.energyLevel}%</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>HEALTH MONITOR</Text>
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
    backgroundColor: NothingColors.background,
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
    fontSize: 11,
    color: NothingColors.textSecondary,
    fontWeight: '500',
    letterSpacing: 1,
  },
  greeting: {
    fontSize: 24,
    color: NothingColors.text,
    fontWeight: '300',
    marginTop: 4,
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: NothingColors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '500',
    color: NothingColors.text,
  },
  todayCard: {
    margin: 20,
    backgroundColor: NothingColors.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  todayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  todayTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: NothingColors.text,
  },
  activityRings: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  ringContainer: {
    alignItems: 'center',
  },
  statsRow: {
    marginBottom: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  statDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
  },
  statLabel: {
    flex: 1,
    fontSize: 14,
    color: NothingColors.text,
  },
  statValue: {
    fontSize: 16,
    fontFamily: 'monospace',
    color: NothingColors.text,
    fontWeight: '300',
  },
  stepsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: NothingColors.border,
  },
  stepsLabel: {
    flex: 1,
    fontSize: 14,
    color: NothingColors.text,
    marginLeft: 8,
  },
  stepsValue: {
    fontSize: 16,
    fontFamily: 'monospace',
    color: NothingColors.text,
    fontWeight: '300',
  },
  row: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 20,
  },
  card: {
    backgroundColor: NothingColors.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  cardHalf: {
    flex: 1,
  },
  cardDark: {
    backgroundColor: NothingColors.cardSecondary,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: NothingColors.text,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 12,
    color: NothingColors.textSecondary,
    marginBottom: 16,
  },
  dotProgress: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 4,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  dotActive: {
    backgroundColor: HealthColors.strain,
  },
  dotInactive: {
    backgroundColor: NothingColors.cardSecondary,
  },
  dotCurrent: {
    backgroundColor: NothingColors.text,
  },
  progressLabel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressText: {
    fontSize: 10,
    color: NothingColors.textMuted,
    fontFamily: 'monospace',
  },
  pieChart: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: NothingColors.textMuted,
    alignSelf: 'center',
    overflow: 'hidden',
  },
  pieSlice: {
    width: 40,
    height: 80,
    backgroundColor: NothingColors.cardSecondary,
    position: 'absolute',
    left: 0,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: NothingColors.textSecondary,
    marginBottom: 12,
    letterSpacing: 1,
  },
  stressCard: {
    backgroundColor: NothingColors.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: NothingColors.border,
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
    color: NothingColors.text,
    fontWeight: '500',
  },
  lastUpdated: {
    fontSize: 11,
    color: NothingColors.textMuted,
    marginTop: 4,
    marginLeft: 16,
    fontFamily: 'monospace',
  },
  stressStats: {
    flexDirection: 'row',
    gap: 24,
    marginBottom: 16,
  },
  stressStat: {},
  stressValue: {
    fontSize: 28,
    fontWeight: '300',
    fontFamily: 'monospace',
  },
  stressStatLabel: {
    fontSize: 11,
    color: NothingColors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  energyBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: NothingColors.cardSecondary,
    borderRadius: 8,
    padding: 12,
    gap: 10,
  },
  energyTrack: {
    flex: 1,
    height: 6,
    backgroundColor: NothingColors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  energyFill: {
    height: '100%',
    backgroundColor: HealthColors.success,
    borderRadius: 3,
  },
  energyPercent: {
    fontSize: 14,
    fontWeight: '500',
    color: NothingColors.text,
    fontFamily: 'monospace',
  },
  vitalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
});
