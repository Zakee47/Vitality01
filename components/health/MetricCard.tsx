import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  status?: 'normal' | 'lower' | 'higher' | 'optimal';
  icon?: keyof typeof Ionicons.glyphMap;
  color?: string;
  trend?: 'up' | 'down' | 'stable';
  onPress?: () => void;
  compact?: boolean;
}

const statusColors = {
  normal: '#22C55E',
  lower: '#EF4444',
  higher: '#F59E0B',
  optimal: '#22C55E',
};

const statusLabels = {
  normal: 'Normal',
  lower: 'Lower',
  higher: 'Higher',
  optimal: 'Optimal',
};

export function MetricCard({
  title,
  value,
  unit,
  status,
  icon,
  color = '#6B7280',
  trend,
  onPress,
  compact = false,
}: MetricCardProps) {
  const content = (
    <View style={[styles.container, compact && styles.containerCompact]}>
      <View style={styles.header}>
        {icon && (
          <Ionicons name={icon} size={compact ? 16 : 20} color={color} style={styles.icon} />
        )}
        <Text style={[styles.title, compact && styles.titleCompact]}>{title}</Text>
      </View>
      <View style={styles.valueContainer}>
        <Text style={[styles.value, compact && styles.valueCompact]}>
          {value}
          {unit && <Text style={styles.unit}> {unit}</Text>}
        </Text>
        {trend && (
          <Ionicons
            name={trend === 'up' ? 'trending-up' : trend === 'down' ? 'trending-down' : 'remove'}
            size={16}
            color={trend === 'up' ? '#22C55E' : trend === 'down' ? '#EF4444' : '#6B7280'}
            style={styles.trendIcon}
          />
        )}
      </View>
      {status && (
        <View style={styles.statusContainer}>
          <View style={[styles.statusDot, { backgroundColor: statusColors[status] }]} />
          <Text style={[styles.statusText, { color: statusColors[status] }]}>
            {statusLabels[status]}
          </Text>
        </View>
      )}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  containerCompact: {
    padding: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    marginRight: 6,
  },
  title: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  titleCompact: {
    fontSize: 12,
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  value: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  valueCompact: {
    fontSize: 22,
  },
  unit: {
    fontSize: 16,
    fontWeight: '500',
    color: '#6B7280',
  },
  trendIcon: {
    marginLeft: 8,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
