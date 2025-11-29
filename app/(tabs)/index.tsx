import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CircularProgress, MetricCard } from '@/components/health';
import { useHealthStore } from '@/stores/healthStore';
import { NothingColors, HealthColors } from '@/constants/Colors';
import { useResponsive } from '@/hooks/useResponsive';

export default function HomeScreen() {
  const { profile, metrics, workouts } = useHealthStore();
  const { width } = useWindowDimensions();
  const responsive = useResponsive();

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  });

  const latestWorkout = workouts[workouts.length - 1];
  const horizontalPadding = responsive.spacing.lg;
  
  const ringSize = responsive.isSmallDevice ? 90 : responsive.isMediumDevice ? 105 : 120;
  const ringStroke = responsive.isSmallDevice ? 8 : 10;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={[styles.header, { paddingHorizontal: horizontalPadding }]}>
          <View>
            <Text style={[styles.dateText, { fontSize: responsive.fontSize.xs }]}>{today.toUpperCase()}</Text>
            <Text style={[styles.greeting, { fontSize: responsive.fontSize.xxl }]}>
              Hello{profile.name ? `, ${profile.name}` : ''}
            </Text>
          </View>
          <View style={[styles.avatarContainer, { width: responsive.moderateScale(40), height: responsive.moderateScale(40), borderRadius: responsive.moderateScale(20) }]}>
            <Text style={[styles.avatarText, { fontSize: responsive.fontSize.lg }]}>
              {profile.name ? profile.name[0].toUpperCase() : 'U'}
            </Text>
          </View>
        </View>

        <View style={[styles.todayCard, { margin: horizontalPadding, padding: horizontalPadding }]}>
          <View style={styles.todayHeader}>
            <Text style={[styles.todayTitle, { fontSize: responsive.fontSize.lg }]}>Today's activities</Text>
            <Ionicons name="ellipsis-horizontal" size={responsive.iconSize.md} color={NothingColors.textSecondary} />
          </View>
          
          <View style={styles.activityRings}>
            <View style={styles.ringContainer}>
              <CircularProgress
                value={metrics.strain}
                size={ringSize}
                strokeWidth={ringStroke}
                color={HealthColors.strain}
                label="Strain"
              />
            </View>
            <View style={styles.ringContainer}>
              <CircularProgress
                value={metrics.recovery}
                size={ringSize}
                strokeWidth={ringStroke}
                color={HealthColors.recovery}
                label="Recovery"
              />
            </View>
            <View style={styles.ringContainer}>
              <CircularProgress
                value={metrics.sleep}
                size={ringSize}
                strokeWidth={ringStroke}
                color={HealthColors.sleep}
                label="Sleep"
              />
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <View style={[styles.statDot, { backgroundColor: HealthColors.strain }]} />
              <Text style={[styles.statLabel, { fontSize: responsive.fontSize.md }]}>Calories (kcal)</Text>
              <Text style={[styles.statValue, { fontSize: responsive.fontSize.lg }]}>{latestWorkout?.calories || 0}/200</Text>
            </View>
            <View style={styles.statItem}>
              <View style={[styles.statDot, { backgroundColor: NothingColors.textMuted }]} />
              <Text style={[styles.statLabel, { fontSize: responsive.fontSize.md }]}>Exercise (min)</Text>
              <Text style={[styles.statValue, { fontSize: responsive.fontSize.lg }]}>{latestWorkout?.duration || 0}/30</Text>
            </View>
            <View style={styles.statItem}>
              <View style={[styles.statDot, { backgroundColor: NothingColors.textMuted }]} />
              <Text style={[styles.statLabel, { fontSize: responsive.fontSize.md }]}>Stand (time)</Text>
              <Text style={[styles.statValue, { fontSize: responsive.fontSize.lg }]}>8/12</Text>
            </View>
          </View>

          <View style={styles.stepsRow}>
            <Ionicons name="walk-outline" size={responsive.iconSize.md} color={NothingColors.text} />
            <Text style={[styles.stepsLabel, { fontSize: responsive.fontSize.md }]}>Steps</Text>
            <Text style={[styles.stepsValue, { fontSize: responsive.fontSize.lg }]}>2400/4000</Text>
          </View>
        </View>

        <View style={[styles.row, { paddingHorizontal: horizontalPadding, gap: responsive.spacing.md }]}>
          <View style={[styles.card, styles.cardHalf, { padding: horizontalPadding }]}>
            <Text style={[styles.cardTitle, { fontSize: responsive.fontSize.md }]}>Custom running coach</Text>
            <Text style={[styles.cardSubtitle, { fontSize: responsive.fontSize.sm }]}>Next run in 1 day</Text>
            <View style={[styles.dotProgress, { gap: responsive.spacing.xs }]}>
              {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                <View 
                  key={i} 
                  style={[
                    styles.dot,
                    { width: responsive.moderateScale(12), height: responsive.moderateScale(12), borderRadius: responsive.moderateScale(6) }, 
                    i <= 3 ? styles.dotActive : styles.dotInactive,
                    i === 3 && styles.dotCurrent
                  ]} 
                />
              ))}
            </View>
            <View style={styles.progressLabel}>
              <Text style={[styles.progressText, { fontSize: responsive.fontSize.xs }]}>1/7</Text>
              <Text style={[styles.progressText, { fontSize: responsive.fontSize.xs }]}>7/7</Text>
            </View>
          </View>
          <View style={[styles.card, styles.cardHalf, styles.cardDark, { padding: horizontalPadding }]}>
            <View style={[styles.pieChart, { width: responsive.moderateScale(80), height: responsive.moderateScale(80), borderRadius: responsive.moderateScale(40) }]}>
              <View style={[styles.pieSlice, { width: responsive.moderateScale(40), height: responsive.moderateScale(80) }]} />
            </View>
          </View>
        </View>

        <View style={[styles.section, { paddingHorizontal: horizontalPadding }]}>
          <Text style={[styles.sectionTitle, { fontSize: responsive.fontSize.xs }]}>STRESS & ENERGY</Text>
          <View style={[styles.stressCard, { padding: horizontalPadding }]}>
            <View style={styles.stressHeader}>
              <View>
                <View style={styles.stressIndicator}>
                  <View style={[styles.stressStatus, { backgroundColor: HealthColors.success }]} />
                  <Text style={[styles.stressLabel, { fontSize: responsive.fontSize.md }]}>Today's stress</Text>
                </View>
                <Text style={[styles.lastUpdated, { fontSize: responsive.fontSize.xs }]}>Last updated at 7:54 AM</Text>
              </View>
              <CircularProgress
                value={metrics.stressLevel}
                maxValue={100}
                size={responsive.moderateScale(60)}
                strokeWidth={5}
                color={HealthColors.success}
                showValue={true}
                unit=""
              />
            </View>
            <View style={styles.stressStats}>
              <View style={styles.stressStat}>
                <Text style={[styles.stressValue, { color: HealthColors.strain, fontSize: responsive.fontSize.xxxl }]}>36</Text>
                <Text style={[styles.stressStatLabel, { fontSize: responsive.fontSize.xs }]}>Highest</Text>
              </View>
              <View style={styles.stressStat}>
                <Text style={[styles.stressValue, { color: HealthColors.success, fontSize: responsive.fontSize.xxxl }]}>6</Text>
                <Text style={[styles.stressStatLabel, { fontSize: responsive.fontSize.xs }]}>Lowest</Text>
              </View>
              <View style={styles.stressStat}>
                <Text style={[styles.stressValue, { color: NothingColors.text, fontSize: responsive.fontSize.xxxl }]}>11</Text>
                <Text style={[styles.stressStatLabel, { fontSize: responsive.fontSize.xs }]}>Average</Text>
              </View>
            </View>
            <View style={[styles.energyBar, { padding: responsive.spacing.md, gap: responsive.spacing.sm }]}>
              <Ionicons name="flash" size={responsive.iconSize.sm} color={HealthColors.warning} />
              <View style={styles.energyTrack}>
                <View style={[styles.energyFill, { width: `${metrics.energyLevel}%` }]} />
              </View>
              <Text style={[styles.energyPercent, { fontSize: responsive.fontSize.md }]}>{metrics.energyLevel}%</Text>
            </View>
          </View>
        </View>

        <View style={[styles.section, { paddingHorizontal: horizontalPadding }]}>
          <Text style={[styles.sectionTitle, { fontSize: responsive.fontSize.xs }]}>HEALTH MONITOR</Text>
          <View style={[styles.vitalsGrid, { gap: responsive.spacing.sm }]}>
            <View style={styles.vitalsRow}>
              <View style={styles.vitalsCol}>
                <MetricCard
                  title="RR"
                  value={metrics.respiratoryRate}
                  unit="rpm"
                  status="normal"
                  icon="pulse-outline"
                  color={HealthColors.heart}
                  compact
                />
              </View>
              <View style={styles.vitalsCol}>
                <MetricCard
                  title="RHR"
                  value={metrics.heartRate}
                  unit="bpm"
                  status="lower"
                  icon="heart-outline"
                  color={HealthColors.heart}
                  compact
                />
              </View>
              <View style={styles.vitalsCol}>
                <MetricCard
                  title="HRV"
                  value={metrics.hrv}
                  unit="ms"
                  status="normal"
                  icon="analytics-outline"
                  color={HealthColors.info}
                  compact
                />
              </View>
            </View>
            <View style={styles.vitalsRow}>
              <View style={styles.vitalsCol}>
                <MetricCard
                  title="SpO2"
                  value={metrics.spo2}
                  unit="%"
                  status="normal"
                  icon="water-outline"
                  color={HealthColors.water}
                  compact
                />
              </View>
              <View style={styles.vitalsCol}>
                <MetricCard
                  title="Temp"
                  value={metrics.temperature}
                  unit="°C"
                  status="normal"
                  icon="thermometer-outline"
                  color={HealthColors.warning}
                  compact
                />
              </View>
              <View style={styles.vitalsCol}>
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
    paddingTop: 16,
  },
  dateText: {
    color: NothingColors.textSecondary,
    fontWeight: '500',
    letterSpacing: 1,
  },
  greeting: {
    color: NothingColors.text,
    fontWeight: '300',
    marginTop: 4,
  },
  avatarContainer: {
    backgroundColor: NothingColors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  avatarText: {
    fontWeight: '500',
    color: NothingColors.text,
  },
  todayCard: {
    backgroundColor: NothingColors.card,
    borderRadius: 20,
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
    color: NothingColors.text,
  },
  statValue: {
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
    color: NothingColors.text,
    marginLeft: 8,
  },
  stepsValue: {
    fontFamily: 'monospace',
    color: NothingColors.text,
    fontWeight: '300',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  card: {
    backgroundColor: NothingColors.card,
    borderRadius: 16,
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
    fontWeight: '500',
    color: NothingColors.text,
    marginBottom: 4,
  },
  cardSubtitle: {
    color: NothingColors.textSecondary,
    marginBottom: 16,
  },
  dotProgress: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  dot: {},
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
    color: NothingColors.textMuted,
    fontFamily: 'monospace',
  },
  pieChart: {
    backgroundColor: NothingColors.textMuted,
    alignSelf: 'center',
    overflow: 'hidden',
  },
  pieSlice: {
    backgroundColor: NothingColors.cardSecondary,
    position: 'absolute',
    left: 0,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontWeight: '600',
    color: NothingColors.textSecondary,
    marginBottom: 12,
    letterSpacing: 1,
  },
  stressCard: {
    backgroundColor: NothingColors.card,
    borderRadius: 16,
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
    color: NothingColors.text,
    fontWeight: '500',
  },
  lastUpdated: {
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
    fontWeight: '300',
    fontFamily: 'monospace',
  },
  stressStatLabel: {
    color: NothingColors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  energyBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: NothingColors.cardSecondary,
    borderRadius: 8,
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
    fontWeight: '500',
    color: NothingColors.text,
    fontFamily: 'monospace',
  },
  vitalsGrid: {
    flexDirection: 'column',
    gap: 12,
  },
  vitalsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  vitalsCol: {
    flex: 1,
  },
});
