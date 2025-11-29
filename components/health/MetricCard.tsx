import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NothingColors } from '@/constants/Colors';
import { useResponsive } from '@/hooks/useResponsive';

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
  normal: NothingColors.success,
  lower: NothingColors.accent,
  higher: NothingColors.warning,
  optimal: NothingColors.success,
};

export function MetricCard({
  title,
  value,
  unit,
  status,
  icon,
  color = NothingColors.textSecondary,
  trend,
  onPress,
  compact = false,
}: MetricCardProps) {
  const responsive = useResponsive();
  
  const containerPadding = compact ? responsive.spacing.md : responsive.spacing.md + 2;
  const titleFontSize = compact ? responsive.fontSize.xs : responsive.fontSize.xs + 1;
  const valueFontSize = compact ? responsive.fontSize.xl - 2 : responsive.fontSize.xl + 2;
  const iconSize = compact ? responsive.iconSize.sm - 2 : responsive.iconSize.md;
  const unitFontSize = responsive.fontSize.sm;
  const statusFontSize = responsive.fontSize.xs;
  const trendIconSize = responsive.iconSize.sm - 2;

  const content = (
    <View style={[
      styles.container, 
      { padding: containerPadding, borderRadius: responsive.borderRadius.xl }
    ]}>
      <View style={[styles.header, { marginBottom: responsive.spacing.sm }]}>
        {icon && (
          <Ionicons name={icon} size={iconSize} color={color} style={[styles.icon, { marginRight: responsive.spacing.xs }]} />
        )}
        <Text style={[styles.title, { fontSize: titleFontSize }]}>{title}</Text>
      </View>
      <View style={styles.valueContainer}>
        <Text style={[styles.value, { fontSize: valueFontSize }]}>
          {value}
          {unit && <Text style={[styles.unit, { fontSize: unitFontSize }]}>{unit}</Text>}
        </Text>
        {trend && (
          <Ionicons
            name={trend === 'up' ? 'trending-up' : trend === 'down' ? 'trending-down' : 'remove'}
            size={trendIconSize}
            color={trend === 'up' ? NothingColors.success : trend === 'down' ? NothingColors.accent : NothingColors.textSecondary}
            style={[styles.trendIcon, { marginLeft: responsive.spacing.xs }]}
          />
        )}
      </View>
      {status && (
        <View style={[styles.statusContainer, { marginTop: responsive.spacing.xs }]}>
          <View style={[styles.statusDot, { backgroundColor: statusColors[status], width: responsive.moderateScale(6), height: responsive.moderateScale(6), marginRight: responsive.spacing.xs }]} />
          <Text style={[styles.statusText, { color: statusColors[status], fontSize: statusFontSize }]}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Text>
        </View>
      )}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={styles.touchable}>
        {content}
      </TouchableOpacity>
    );
  }

  return <View style={styles.touchable}>{content}</View>;
}

const styles = StyleSheet.create({
  touchable: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: NothingColors.card,
    ...(Platform.OS === 'web' ? {} : {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 3,
    }),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {},
  title: {
    color: NothingColors.textSecondary,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  value: {
    fontWeight: '300',
    color: NothingColors.text,
    fontFamily: 'monospace',
  },
  unit: {
    fontWeight: '400',
    color: NothingColors.textSecondary,
    marginLeft: 2,
  },
  trendIcon: {},
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    borderRadius: 3,
  },
  statusText: {
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
