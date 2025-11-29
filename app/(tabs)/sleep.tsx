import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path, Line, Text as SvgText, Circle } from 'react-native-svg';
import { useHealthStore } from '@/stores/healthStore';
import { NothingColors, HealthColors } from '@/constants/Colors';
import { SleepData } from '@/types/health';

const { width } = Dimensions.get('window');
const CHART_WIDTH = width - 80;
const CHART_HEIGHT = 120;

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

function formatHoursMinutes(hours: number): string {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return `${h}h ${m}m`;
}

function SleepStagesChart({ data }: { data: SleepData }) {
  if (!data.stages || data.stages.length < 2) {
    return (
      <View style={styles.chartPlaceholder}>
        <Text style={styles.chartPlaceholderText}>No detailed sleep data available</Text>
      </View>
    );
  }

  const stageToY = (stage: string): number => {
    switch (stage) {
      case 'awake': return 10;
      case 'rem': return 35;
      case 'light': return 65;
      case 'deep': return 100;
      default: return 65;
    }
  };

  const stages = data.stages;
  const points = stages.map((s, i) => ({
    x: (i / (stages.length - 1)) * CHART_WIDTH,
    y: stageToY(s.stage),
  }));

  let pathD = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const cpx1 = prev.x + (curr.x - prev.x) * 0.5;
    const cpx2 = prev.x + (curr.x - prev.x) * 0.5;
    pathD += ` C ${cpx1} ${prev.y}, ${cpx2} ${curr.y}, ${curr.x} ${curr.y}`;
  }

  const timeLabels = [];
  const step = Math.floor(stages.length / 5);
  for (let i = 0; i < stages.length; i += step) {
    if (i < stages.length) {
      timeLabels.push({ x: (i / (stages.length - 1)) * CHART_WIDTH, time: stages[i].time });
    }
  }

  return (
    <View style={styles.chartContainer}>
      <View style={styles.chartLabels}>
        <Text style={styles.chartLabel}>Awake</Text>
        <Text style={styles.chartLabel}>REM</Text>
        <Text style={styles.chartLabel}>Light</Text>
        <Text style={styles.chartLabel}>Deep</Text>
      </View>
      <Svg width={CHART_WIDTH} height={CHART_HEIGHT + 30}>
        {[10, 35, 65, 100].map((y, i) => (
          <Line
            key={i}
            x1={0}
            y1={y}
            x2={CHART_WIDTH}
            y2={y}
            stroke={NothingColors.border}
            strokeWidth={1}
            strokeDasharray="4,4"
          />
        ))}
        <Path
          d={pathD}
          stroke={HealthColors.sleep}
          strokeWidth={2.5}
          fill="none"
        />
        {timeLabels.map((label, i) => (
          <SvgText
            key={i}
            x={label.x}
            y={CHART_HEIGHT + 20}
            fill={NothingColors.textSecondary}
            fontSize={10}
            textAnchor="middle"
          >
            {label.time}
          </SvgText>
        ))}
      </Svg>
    </View>
  );
}

export default function SleepScreen() {
  const { sleepData } = useHealthStore();
  const last7Days = sleepData.slice(-7);
  const [selectedIndex, setSelectedIndex] = useState(last7Days.length - 1);
  
  const selectedData = last7Days[selectedIndex] || last7Days[last7Days.length - 1];
  
  const getDayOfWeek = (date: Date) => {
    return date.getDay();
  };

  const getMoodEmoji = (mood: string) => {
    switch (mood) {
      case 'great': return '😊';
      case 'ok': return '😐';
      case 'bad': return '😞';
      default: return '😐';
    }
  };

  const getMoodText = (mood: string) => {
    switch (mood) {
      case 'great': return 'Great';
      case 'ok': return 'OK';
      case 'bad': return 'Poor';
      default: return 'OK';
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
          <Text style={styles.headerTitle}>Sleep Monitor</Text>
          <View style={styles.headerIcon}>
            <Ionicons name="moon" size={20} color={HealthColors.sleep} />
          </View>
        </View>

        <View style={styles.daySelector}>
          {last7Days.map((data, index) => {
            const dayIndex = getDayOfWeek(data.date);
            const isSelected = index === selectedIndex;
            
            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.dayButton,
                  isSelected && styles.dayButtonSelected,
                ]}
                onPress={() => setSelectedIndex(index)}
              >
                <Text style={[
                  styles.dayText,
                  isSelected && styles.dayTextSelected,
                ]}>
                  {DAYS[dayIndex]}
                </Text>
                {isSelected && <View style={styles.dayIndicator} />}
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <View style={styles.summaryMain}>
              <Text style={styles.summaryValue}>{formatHoursMinutes(selectedData.totalSleep)}</Text>
              <Text style={styles.summaryLabel}>asleep</Text>
              <Text style={styles.summarySubtext}>{formatHoursMinutes(selectedData.timeInBed)} in bed</Text>
            </View>
            <View style={styles.qualityContainer}>
              <Text style={[styles.qualityValue, { color: selectedData.sleepQuality >= 70 ? HealthColors.success : selectedData.sleepQuality >= 50 ? HealthColors.warning : HealthColors.danger }]}>
                {selectedData.sleepQuality}%
              </Text>
              <Text style={styles.qualityLabel}>Sleep quality</Text>
            </View>
          </View>
          
          <View style={styles.timeRow}>
            <View style={styles.timeItem}>
              <Ionicons name="bed-outline" size={14} color={HealthColors.sleep} />
              <Text style={styles.timeValue}>{selectedData.bedTime}</Text>
            </View>
            <View style={styles.timeDivider} />
            <View style={styles.timeItem}>
              <Ionicons name="sunny-outline" size={14} color={HealthColors.warning} />
              <Text style={styles.timeValue}>{selectedData.wakeTime}</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>SLEEP STAGES</Text>
          <View style={styles.chartCard}>
            <SleepStagesChart data={selectedData} />
          </View>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <View style={styles.statIconContainer}>
              <Ionicons name="bar-chart-outline" size={18} color={HealthColors.info} />
            </View>
            <Text style={styles.statValue}>{selectedData.regularity}%</Text>
            <Text style={styles.statLabel}>Regularity</Text>
          </View>
          
          <View style={styles.statCard}>
            <View style={styles.statIconContainer}>
              <Ionicons name="time-outline" size={18} color={HealthColors.sleep} />
            </View>
            <Text style={styles.statValue}>{selectedData.asleepAfter} min</Text>
            <Text style={styles.statLabel}>Asleep after</Text>
          </View>
          
          <View style={styles.statCard}>
            <View style={styles.statIconContainer}>
              <Ionicons name="moon-outline" size={18} color={NothingColors.text} />
            </View>
            <Text style={styles.statValue}>{selectedData.bedTime}</Text>
            <Text style={styles.statLabel}>Went to bed</Text>
          </View>
          
          <View style={styles.statCard}>
            <View style={styles.statIconContainer}>
              <Ionicons name="sunny-outline" size={18} color={HealthColors.warning} />
            </View>
            <Text style={styles.statValue}>{selectedData.wakeTime}</Text>
            <Text style={styles.statLabel}>Woke up</Text>
          </View>
          
          <View style={styles.statCard}>
            <View style={styles.statIconContainer}>
              <Text style={styles.snoreIcon}>💤</Text>
            </View>
            <Text style={styles.statValue}>{selectedData.snoreTime} min</Text>
            <Text style={styles.statLabel}>Snore</Text>
          </View>
          
          <View style={styles.statCard}>
            <View style={styles.statIconContainer}>
              <Text style={styles.moodIcon}>{getMoodEmoji(selectedData.wakeUpMood)}</Text>
            </View>
            <Text style={styles.statValue}>{getMoodText(selectedData.wakeUpMood)}</Text>
            <Text style={styles.statLabel}>Wake up mood</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>VITALS DURING SLEEP</Text>
          <View style={styles.vitalsCard}>
            <View style={styles.vitalItem}>
              <View style={styles.vitalIconContainer}>
                <Ionicons name="heart" size={16} color={HealthColors.heart} />
              </View>
              <View style={styles.vitalInfo}>
                <Text style={styles.vitalLabel}>Average Heart Rate</Text>
                <Text style={styles.vitalValue}>{selectedData.heartRateAvg} <Text style={styles.vitalUnit}>bpm</Text></Text>
              </View>
            </View>
            <View style={styles.vitalDivider} />
            <View style={styles.vitalItem}>
              <View style={styles.vitalIconContainer}>
                <Ionicons name="heart-outline" size={16} color={HealthColors.success} />
              </View>
              <View style={styles.vitalInfo}>
                <Text style={styles.vitalLabel}>Lowest Heart Rate</Text>
                <Text style={styles.vitalValue}>{selectedData.heartRateMin} <Text style={styles.vitalUnit}>bpm</Text></Text>
              </View>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.shareButton}>
          <Ionicons name="share-outline" size={18} color={NothingColors.text} />
          <Text style={styles.shareButtonText}>Share sleep report</Text>
        </TouchableOpacity>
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
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '300',
    color: NothingColors.text,
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: NothingColors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  daySelector: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  dayButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: NothingColors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  dayButtonSelected: {
    backgroundColor: NothingColors.cardSecondary,
    borderColor: HealthColors.sleep,
  },
  dayText: {
    fontSize: 14,
    fontWeight: '500',
    color: NothingColors.textSecondary,
  },
  dayTextSelected: {
    color: NothingColors.text,
  },
  dayIndicator: {
    position: 'absolute',
    bottom: -8,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: HealthColors.sleep,
  },
  summaryCard: {
    marginHorizontal: 20,
    backgroundColor: NothingColors.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: NothingColors.border,
    marginBottom: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  summaryMain: {},
  summaryValue: {
    fontSize: 36,
    fontWeight: '300',
    color: NothingColors.text,
    fontFamily: 'monospace',
  },
  summaryLabel: {
    fontSize: 16,
    color: NothingColors.textSecondary,
    marginTop: -4,
  },
  summarySubtext: {
    fontSize: 12,
    color: NothingColors.textMuted,
    marginTop: 4,
  },
  qualityContainer: {
    alignItems: 'flex-end',
  },
  qualityValue: {
    fontSize: 32,
    fontWeight: '300',
    fontFamily: 'monospace',
  },
  qualityLabel: {
    fontSize: 12,
    color: NothingColors.textSecondary,
    marginTop: -2,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: NothingColors.border,
  },
  timeItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timeDivider: {
    width: 1,
    height: 20,
    backgroundColor: NothingColors.border,
    marginHorizontal: 16,
  },
  timeValue: {
    fontSize: 14,
    color: NothingColors.text,
    fontFamily: 'monospace',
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
  chartCard: {
    backgroundColor: NothingColors.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  chartContainer: {
    flexDirection: 'row',
  },
  chartLabels: {
    width: 45,
    justifyContent: 'space-between',
    paddingVertical: 2,
    marginRight: 8,
  },
  chartLabel: {
    fontSize: 9,
    color: NothingColors.textMuted,
    textAlign: 'right',
  },
  chartPlaceholder: {
    height: CHART_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chartPlaceholderText: {
    fontSize: 12,
    color: NothingColors.textMuted,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 20,
  },
  statCard: {
    width: (width - 60) / 3,
    backgroundColor: NothingColors.card,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: NothingColors.border,
    alignItems: 'center',
  },
  statIconContainer: {
    marginBottom: 8,
  },
  snoreIcon: {
    fontSize: 18,
  },
  moodIcon: {
    fontSize: 18,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '500',
    color: NothingColors.text,
    fontFamily: 'monospace',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 10,
    color: NothingColors.textSecondary,
    textAlign: 'center',
  },
  vitalsCard: {
    backgroundColor: NothingColors.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  vitalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  vitalIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: NothingColors.cardSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vitalInfo: {
    flex: 1,
  },
  vitalLabel: {
    fontSize: 12,
    color: NothingColors.textSecondary,
    marginBottom: 2,
  },
  vitalValue: {
    fontSize: 20,
    fontWeight: '300',
    color: NothingColors.text,
    fontFamily: 'monospace',
  },
  vitalUnit: {
    fontSize: 12,
    color: NothingColors.textSecondary,
  },
  vitalDivider: {
    height: 1,
    backgroundColor: NothingColors.border,
    marginVertical: 12,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: NothingColors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: NothingColors.border,
    gap: 8,
    marginBottom: 20,
  },
  shareButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: NothingColors.text,
  },
});
