import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NothingColors, HealthColors } from '@/constants/Colors';
import { useResponsive } from '@/hooks/useResponsive';

interface CalendarModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectDate: (date: Date) => void;
  selectedDate: Date;
  hasDataForDate?: (date: Date) => boolean;
  accentColor?: string;
}

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export function CalendarModal({
  visible,
  onClose,
  onSelectDate,
  selectedDate,
  hasDataForDate,
  accentColor = HealthColors.sleep,
}: CalendarModalProps) {
  const responsive = useResponsive();
  const [currentMonth, setCurrentMonth] = useState(new Date(selectedDate));

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    const startingDayOfWeek = firstDay.getDay();
    const daysInMonth = lastDay.getDate();
    
    const days: (Date | null)[] = [];
    
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }
    
    const remainingDays = 7 - (days.length % 7);
    if (remainingDays < 7) {
      for (let i = 0; i < remainingDays; i++) {
        days.push(null);
      }
    }
    
    return days;
  }, [currentMonth]);

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    const nextMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
    if (nextMonth <= today) {
      setCurrentMonth(nextMonth);
    }
  };

  const isDateSelected = (date: Date) => {
    return date.toDateString() === selectedDate.toDateString();
  };

  const isToday = (date: Date) => {
    return date.toDateString() === today.toDateString();
  };

  const isFuture = (date: Date) => {
    return date > today;
  };

  const handleDatePress = (date: Date) => {
    if (!isFuture(date)) {
      onSelectDate(date);
      onClose();
    }
  };

  const daySize = responsive.isSmallDevice ? 36 : 42;
  const canGoNext = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1) <= today;

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={true}
      onRequestClose={onClose}
    >
      <TouchableOpacity 
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <TouchableOpacity 
          activeOpacity={1}
          style={[styles.container, { padding: responsive.spacing.xl }]}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={[styles.header, { marginBottom: responsive.spacing.lg }]}>
            <TouchableOpacity 
              onPress={goToPreviousMonth}
              style={[styles.navButton, { padding: responsive.spacing.sm }]}
            >
              <Ionicons name="chevron-back" size={responsive.iconSize.lg} color={NothingColors.text} />
            </TouchableOpacity>
            
            <Text style={[styles.monthTitle, { fontSize: responsive.fontSize.lg }]}>
              {MONTHS[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </Text>
            
            <TouchableOpacity 
              onPress={goToNextMonth}
              style={[styles.navButton, { padding: responsive.spacing.sm, opacity: canGoNext ? 1 : 0.3 }]}
              disabled={!canGoNext}
            >
              <Ionicons name="chevron-forward" size={responsive.iconSize.lg} color={NothingColors.text} />
            </TouchableOpacity>
          </View>

          <View style={[styles.weekDays, { marginBottom: responsive.spacing.sm }]}>
            {DAYS_OF_WEEK.map((day) => (
              <View key={day} style={[styles.weekDayCell, { width: daySize, height: daySize }]}>
                <Text style={[styles.weekDayText, { fontSize: responsive.fontSize.xs }]}>{day}</Text>
              </View>
            ))}
          </View>

          <View style={styles.daysGrid}>
            {calendarDays.map((date, index) => {
              if (!date) {
                return <View key={`empty-${index}`} style={[styles.dayCell, { width: daySize, height: daySize }]} />;
              }

              const selected = isDateSelected(date);
              const isCurrentDay = isToday(date);
              const future = isFuture(date);
              const hasData = hasDataForDate ? hasDataForDate(date) : true;

              return (
                <TouchableOpacity
                  key={date.toISOString()}
                  style={[
                    styles.dayCell,
                    { width: daySize, height: daySize, borderRadius: daySize / 2 },
                    selected && [styles.dayCellSelected, { backgroundColor: accentColor }],
                    isCurrentDay && !selected && styles.dayCellToday,
                  ]}
                  onPress={() => handleDatePress(date)}
                  disabled={future}
                >
                  <Text style={[
                    styles.dayText,
                    { fontSize: responsive.fontSize.md },
                    selected && styles.dayTextSelected,
                    isCurrentDay && !selected && [styles.dayTextToday, { color: accentColor }],
                    future && styles.dayTextDisabled,
                  ]}>
                    {date.getDate()}
                  </Text>
                  {hasData && !future && (
                    <View style={[
                      styles.dataDot,
                      { backgroundColor: selected ? NothingColors.text : accentColor }
                    ]} />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={[styles.footer, { marginTop: responsive.spacing.lg }]}>
            <TouchableOpacity
              style={[styles.todayButton, { paddingVertical: responsive.spacing.sm, paddingHorizontal: responsive.spacing.lg }]}
              onPress={() => {
                setCurrentMonth(new Date(today));
                onSelectDate(today);
                onClose();
              }}
            >
              <Text style={[styles.todayButtonText, { fontSize: responsive.fontSize.md, color: accentColor }]}>
                Go to Today
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: NothingColors.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: NothingColors.border,
    width: '90%',
    maxWidth: 380,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navButton: {
    borderRadius: 8,
    backgroundColor: NothingColors.cardSecondary,
  },
  monthTitle: {
    color: NothingColors.text,
    fontWeight: '500',
  },
  weekDays: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  weekDayCell: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekDayText: {
    color: NothingColors.textSecondary,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  dayCell: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCellSelected: {
    borderWidth: 0,
  },
  dayCellToday: {
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  dayText: {
    color: NothingColors.text,
    fontWeight: '400',
  },
  dayTextSelected: {
    color: NothingColors.background,
    fontWeight: '600',
  },
  dayTextToday: {
    fontWeight: '600',
  },
  dayTextDisabled: {
    color: NothingColors.textMuted,
  },
  dataDot: {
    position: 'absolute',
    bottom: 4,
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  footer: {
    alignItems: 'center',
  },
  todayButton: {
    borderRadius: 20,
    backgroundColor: NothingColors.cardSecondary,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  todayButtonText: {
    fontWeight: '500',
  },
});
