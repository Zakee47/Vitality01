import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path, Line, Text as SvgText } from 'react-native-svg';
import { useHealthStore } from '@/stores/healthStore';
import { NothingColors, HealthColors } from '@/constants/Colors';
import { SleepData } from '@/types/health';
import { useResponsive } from '@/hooks/useResponsive';
import { CalendarModal } from '@/components/health';

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

function formatHoursMinutes(hours: number): string {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return `${h}h ${m}m`;
}

function SleepStagesChart({ data, chartWidth }: { data: SleepData; chartWidth: number }) {
  const chartHeight = 120;
  
  if (!data.stages || data.stages.length < 2) {
    return (
      <View style={[styles.chartPlaceholder, { height: chartHeight }]}>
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
    x: (i / (stages.length - 1)) * chartWidth,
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
      timeLabels.push({ x: (i / (stages.length - 1)) * chartWidth, time: stages[i].time });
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
      <Svg width={chartWidth} height={chartHeight + 30}>
        {[10, 35, 65, 100].map((y, i) => (
          <Line
            key={i}
            x1={0}
            y1={y}
            x2={chartWidth}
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
            y={chartHeight + 20}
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
  const { sleepData, getSleepDataForDate } = useHealthStore();
  const { width } = useWindowDimensions();
  const responsive = useResponsive();
  
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showCalendar, setShowCalendar] = useState(false);
  
  const [selectedDayIndex, setSelectedDayIndex] = useState(6);
  
  const weekData = useMemo(() => {
    const days: (SleepData | null)[] = [];
    const endDate = new Date(selectedDate);
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(endDate);
      date.setDate(date.getDate() - i);
      const data = getSleepDataForDate(date);
      days.push(data || null);
    }
    return days;
  }, [selectedDate, sleepData]);
  
  const selectedData = weekData[selectedDayIndex];
  
  const getWeekDates = useMemo(() => {
    const dates: Date[] = [];
    const endDate = new Date(selectedDate);
    for (let i = 6; i >= 0; i--) {
      const date = new Date(endDate);
      date.setDate(date.getDate() - i);
      dates.push(date);
    }
    return dates;
  }, [selectedDate]);
  
  const getDayOfWeek = (date: Date) => {
    return new Date(date).getDay();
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

  const formatDateHeader = (date: Date) => {
    const today = new Date();
    const dateObj = new Date(date);
    
    if (dateObj.toDateString() === today.toDateString()) {
      return 'Today';
    }
    
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    if (dateObj.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    }
    
    return dateObj.toLocaleDateString('en-US', { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric' 
    });
  };

  const hasDataForDate = (date: Date) => {
    return getSleepDataForDate(date) !== undefined;
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedDayIndex(6);
  };
  
  const handleDayPress = (index: number) => {
    setSelectedDayIndex(index);
  };

  const horizontalPadding = responsive.spacing.lg;
  const chartWidth = width - (horizontalPadding * 2) - 80;
  const statCardWidth = (width - (horizontalPadding * 2) - 20) / 3;
  const dayButtonSize = responsive.isSmallDevice ? 36 : 40;

  if (!selectedData) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={[styles.emptyState, { padding: responsive.spacing.xxl }]}>
          <Ionicons name="moon-outline" size={48} color={NothingColors.textMuted} />
          <Text style={styles.emptyText}>No sleep data for this date</Text>
          <TouchableOpacity
            style={[styles.calendarButtonLarge, { marginTop: responsive.spacing.lg }]}
            onPress={() => setShowCalendar(true)}
          >
            <Ionicons name="calendar-outline" size={responsive.iconSize.md} color={HealthColors.sleep} />
            <Text style={[styles.calendarButtonText, { color: HealthColors.sleep }]}>Select Different Date</Text>
          </TouchableOpacity>
        </View>
        <CalendarModal
          visible={showCalendar}
          onClose={() => setShowCalendar(false)}
          onSelectDate={handleDateSelect}
          selectedDate={selectedDate}
          hasDataForDate={hasDataForDate}
          accentColor={HealthColors.sleep}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={[styles.header, { paddingHorizontal: horizontalPadding }]}>
          <View>
            <Text style={[styles.headerSubtitle, { fontSize: responsive.fontSize.xs }]}>
              {formatDateHeader(selectedDate).toUpperCase()}
            </Text>
            <Text style={[styles.headerTitle, { fontSize: responsive.fontSize.xxl }]}>Sleep Monitor</Text>
          </View>
          <TouchableOpacity 
            style={[styles.headerIcon, { width: dayButtonSize, height: dayButtonSize, borderRadius: dayButtonSize / 2 }]}
            onPress={() => setShowCalendar(true)}
          >
            <Ionicons name="calendar-outline" size={responsive.iconSize.md} color={HealthColors.sleep} />
          </TouchableOpacity>
        </View>

        <View style={[styles.daySelector, { paddingHorizontal: horizontalPadding }]}>
          {getWeekDates.map((date, index) => {
            const dayIndex = getDayOfWeek(date);
            const isSelected = index === selectedDayIndex;
            const hasData = weekData[index] !== null;
            
            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.dayButton,
                  { width: dayButtonSize, height: dayButtonSize, borderRadius: dayButtonSize / 2 },
                  isSelected && styles.dayButtonSelected,
                  !hasData && styles.dayButtonNoData,
                ]}
                onPress={() => handleDayPress(index)}
                hitSlop={responsive.hitSlop}
              >
                <Text style={[
                  styles.dayText,
                  { fontSize: responsive.fontSize.md },
                  isSelected && styles.dayTextSelected,
                  !hasData && styles.dayTextNoData,
                ]}>
                  {DAYS[dayIndex]}
                </Text>
                {isSelected && <View style={styles.dayIndicator} />}
                {hasData && !isSelected && <View style={styles.dataIndicator} />}
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={[styles.summaryCard, { marginHorizontal: horizontalPadding, padding: horizontalPadding }]}>
          <View style={styles.summaryRow}>
            <View style={styles.summaryMain}>
              <Text style={[styles.summaryValue, { fontSize: responsive.isSmallDevice ? 28 : 36 }]}>
                {formatHoursMinutes(selectedData.totalSleep)}
              </Text>
              <Text style={[styles.summaryLabel, { fontSize: responsive.fontSize.lg }]}>asleep</Text>
              <Text style={[styles.summarySubtext, { fontSize: responsive.fontSize.sm }]}>
                {formatHoursMinutes(selectedData.timeInBed)} in bed
              </Text>
            </View>
            <View style={styles.qualityContainer}>
              <Text style={[
                styles.qualityValue, 
                { fontSize: responsive.isSmallDevice ? 26 : 32, color: selectedData.sleepQuality >= 70 ? HealthColors.success : selectedData.sleepQuality >= 50 ? HealthColors.warning : HealthColors.danger }
              ]}>
                {selectedData.sleepQuality}%
              </Text>
              <Text style={[styles.qualityLabel, { fontSize: responsive.fontSize.sm }]}>Sleep quality</Text>
            </View>
          </View>
          
          <View style={styles.timeRow}>
            <View style={styles.timeItem}>
              <Ionicons name="bed-outline" size={responsive.iconSize.sm} color={HealthColors.sleep} />
              <Text style={[styles.timeValue, { fontSize: responsive.fontSize.md }]}>{selectedData.bedTime}</Text>
            </View>
            <View style={styles.timeDivider} />
            <View style={styles.timeItem}>
              <Ionicons name="sunny-outline" size={responsive.iconSize.sm} color={HealthColors.warning} />
              <Text style={[styles.timeValue, { fontSize: responsive.fontSize.md }]}>{selectedData.wakeTime}</Text>
            </View>
          </View>
        </View>

        <View style={[styles.section, { paddingHorizontal: horizontalPadding }]}>
          <Text style={[styles.sectionTitle, { fontSize: responsive.fontSize.xs }]}>SLEEP STAGES</Text>
          <View style={[styles.chartCard, { padding: horizontalPadding }]}>
            <SleepStagesChart data={selectedData} chartWidth={chartWidth} />
          </View>
        </View>

        <View style={[styles.statsGrid, { paddingHorizontal: horizontalPadding }]}>
          <View style={[styles.statCard, { width: statCardWidth, padding: responsive.spacing.md }]}>
            <View style={styles.statIconContainer}>
              <Ionicons name="bar-chart-outline" size={responsive.iconSize.md} color={HealthColors.info} />
            </View>
            <Text style={[styles.statValue, { fontSize: responsive.fontSize.lg }]}>{selectedData.regularity}%</Text>
            <Text style={[styles.statLabel, { fontSize: responsive.fontSize.xs }]}>Regularity</Text>
          </View>
          
          <View style={[styles.statCard, { width: statCardWidth, padding: responsive.spacing.md }]}>
            <View style={styles.statIconContainer}>
              <Ionicons name="time-outline" size={responsive.iconSize.md} color={HealthColors.sleep} />
            </View>
            <Text style={[styles.statValue, { fontSize: responsive.fontSize.lg }]}>{selectedData.asleepAfter} min</Text>
            <Text style={[styles.statLabel, { fontSize: responsive.fontSize.xs }]}>Asleep after</Text>
          </View>
          
          <View style={[styles.statCard, { width: statCardWidth, padding: responsive.spacing.md }]}>
            <View style={styles.statIconContainer}>
              <Ionicons name="moon-outline" size={responsive.iconSize.md} color={NothingColors.text} />
            </View>
            <Text style={[styles.statValue, { fontSize: responsive.fontSize.lg }]}>{selectedData.bedTime}</Text>
            <Text style={[styles.statLabel, { fontSize: responsive.fontSize.xs }]}>Went to bed</Text>
          </View>
          
          <View style={[styles.statCard, { width: statCardWidth, padding: responsive.spacing.md }]}>
            <View style={styles.statIconContainer}>
              <Ionicons name="sunny-outline" size={responsive.iconSize.md} color={HealthColors.warning} />
            </View>
            <Text style={[styles.statValue, { fontSize: responsive.fontSize.lg }]}>{selectedData.wakeTime}</Text>
            <Text style={[styles.statLabel, { fontSize: responsive.fontSize.xs }]}>Woke up</Text>
          </View>
          
          <View style={[styles.statCard, { width: statCardWidth, padding: responsive.spacing.md }]}>
            <View style={styles.statIconContainer}>
              <Text style={[styles.snoreIcon, { fontSize: responsive.fontSize.xl }]}>💤</Text>
            </View>
            <Text style={[styles.statValue, { fontSize: responsive.fontSize.lg }]}>{selectedData.snoreTime} min</Text>
            <Text style={[styles.statLabel, { fontSize: responsive.fontSize.xs }]}>Snore</Text>
          </View>
          
          <View style={[styles.statCard, { width: statCardWidth, padding: responsive.spacing.md }]}>
            <View style={styles.statIconContainer}>
              <Text style={[styles.moodIcon, { fontSize: responsive.fontSize.xl }]}>{getMoodEmoji(selectedData.wakeUpMood)}</Text>
            </View>
            <Text style={[styles.statValue, { fontSize: responsive.fontSize.lg }]}>{getMoodText(selectedData.wakeUpMood)}</Text>
            <Text style={[styles.statLabel, { fontSize: responsive.fontSize.xs }]}>Wake up mood</Text>
          </View>
        </View>

        <View style={[styles.section, { paddingHorizontal: horizontalPadding }]}>
          <Text style={[styles.sectionTitle, { fontSize: responsive.fontSize.xs }]}>VITALS DURING SLEEP</Text>
          <View style={[styles.vitalsCard, { padding: horizontalPadding }]}>
            <View style={styles.vitalItem}>
              <View style={[styles.vitalIconContainer, { width: responsive.moderateScale(36), height: responsive.moderateScale(36), borderRadius: responsive.moderateScale(18) }]}>
                <Ionicons name="heart" size={responsive.iconSize.md} color={HealthColors.heart} />
              </View>
              <View style={styles.vitalInfo}>
                <Text style={[styles.vitalLabel, { fontSize: responsive.fontSize.sm }]}>Average Heart Rate</Text>
                <Text style={[styles.vitalValue, { fontSize: responsive.fontSize.xl }]}>
                  {selectedData.heartRateAvg} <Text style={[styles.vitalUnit, { fontSize: responsive.fontSize.sm }]}>bpm</Text>
                </Text>
              </View>
            </View>
            <View style={styles.vitalDivider} />
            <View style={styles.vitalItem}>
              <View style={[styles.vitalIconContainer, { width: responsive.moderateScale(36), height: responsive.moderateScale(36), borderRadius: responsive.moderateScale(18) }]}>
                <Ionicons name="heart-outline" size={responsive.iconSize.md} color={HealthColors.success} />
              </View>
              <View style={styles.vitalInfo}>
                <Text style={[styles.vitalLabel, { fontSize: responsive.fontSize.sm }]}>Lowest Heart Rate</Text>
                <Text style={[styles.vitalValue, { fontSize: responsive.fontSize.xl }]}>
                  {selectedData.heartRateMin} <Text style={[styles.vitalUnit, { fontSize: responsive.fontSize.sm }]}>bpm</Text>
                </Text>
              </View>
            </View>
          </View>
        </View>

        <TouchableOpacity style={[styles.shareButton, { marginHorizontal: horizontalPadding, paddingVertical: responsive.spacing.md }]}>
          <Ionicons name="share-outline" size={responsive.iconSize.md} color={NothingColors.text} />
          <Text style={[styles.shareButtonText, { fontSize: responsive.fontSize.md }]}>Share sleep report</Text>
        </TouchableOpacity>
      </ScrollView>

      <CalendarModal
        visible={showCalendar}
        onClose={() => setShowCalendar(false)}
        onSelectDate={handleDateSelect}
        selectedDate={selectedDate}
        hasDataForDate={hasDataForDate}
        accentColor={HealthColors.sleep}
      />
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
    marginBottom: 20,
  },
  headerSubtitle: {
    color: NothingColors.textSecondary,
    letterSpacing: 1,
    fontWeight: '500',
    marginBottom: 4,
  },
  headerTitle: {
    fontWeight: '300',
    color: NothingColors.text,
  },
  headerIcon: {
    backgroundColor: NothingColors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  daySelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  dayButton: {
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
  dayButtonNoData: {
    opacity: 0.5,
  },
  dayText: {
    fontWeight: '500',
    color: NothingColors.textSecondary,
  },
  dayTextSelected: {
    color: NothingColors.text,
  },
  dayTextNoData: {
    color: NothingColors.textMuted,
  },
  dayIndicator: {
    position: 'absolute',
    bottom: -8,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: HealthColors.sleep,
  },
  dataIndicator: {
    position: 'absolute',
    bottom: 4,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: HealthColors.sleep,
  },
  summaryCard: {
    backgroundColor: NothingColors.card,
    borderRadius: 20,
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
    fontWeight: '300',
    color: NothingColors.text,
    fontFamily: 'monospace',
  },
  summaryLabel: {
    color: NothingColors.textSecondary,
    marginTop: -4,
  },
  summarySubtext: {
    color: NothingColors.textMuted,
    marginTop: 4,
  },
  qualityContainer: {
    alignItems: 'flex-end',
  },
  qualityValue: {
    fontWeight: '300',
    fontFamily: 'monospace',
  },
  qualityLabel: {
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
    color: NothingColors.text,
    fontFamily: 'monospace',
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
  chartCard: {
    backgroundColor: NothingColors.card,
    borderRadius: 16,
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
    gap: 10,
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: NothingColors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: NothingColors.border,
    alignItems: 'center',
  },
  statIconContainer: {
    marginBottom: 8,
  },
  snoreIcon: {},
  moodIcon: {},
  statValue: {
    fontWeight: '500',
    color: NothingColors.text,
    fontFamily: 'monospace',
    marginBottom: 2,
  },
  statLabel: {
    color: NothingColors.textSecondary,
    textAlign: 'center',
  },
  vitalsCard: {
    backgroundColor: NothingColors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  vitalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  vitalIconContainer: {
    backgroundColor: NothingColors.cardSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vitalInfo: {
    flex: 1,
  },
  vitalLabel: {
    color: NothingColors.textSecondary,
    marginBottom: 2,
  },
  vitalValue: {
    fontWeight: '300',
    color: NothingColors.text,
    fontFamily: 'monospace',
  },
  vitalUnit: {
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
    backgroundColor: NothingColors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: NothingColors.border,
    gap: 8,
    marginBottom: 20,
  },
  shareButtonText: {
    fontWeight: '500',
    color: NothingColors.text,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: NothingColors.textSecondary,
    fontSize: 16,
    marginTop: 12,
  },
  calendarButtonLarge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: NothingColors.card,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  calendarButtonText: {
    fontWeight: '500',
  },
});
