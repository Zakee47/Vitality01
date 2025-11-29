import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';

interface NutritionRingProps {
  score: number;
  size?: number;
  showPlate?: boolean;
}

export function NutritionRing({ score, size = 200, showPlate = true }: NutritionRingProps) {
  const strokeWidth = 8;
  const radius = (size - strokeWidth * 2) / 2 - 20;
  const circumference = radius * 2 * Math.PI;
  const percentage = Math.min(score, 100);
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  const svgSize = size - 40;
  const center = svgSize / 2;

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'optimal';
    if (score >= 60) return 'good';
    if (score >= 40) return 'fair';
    return 'needs improvement';
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#22C55E';
    if (score >= 60) return '#8B5CF6';
    if (score >= 40) return '#F59E0B';
    return '#EF4444';
  };

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {showPlate && (
        <>
          <View style={[styles.fork, { left: size * 0.1 }]} />
          <View style={[styles.knife, { right: size * 0.1 }]} />
        </>
      )}
      <View style={styles.plateOuter}>
        <Svg width={svgSize} height={svgSize} style={styles.svg}>
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke="#E5E7EB"
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray="4 4"
          />
          <G transform={`rotate(-90 ${center} ${center})`}>
            <Circle
              cx={center}
              cy={center}
              r={radius}
              stroke={getScoreColor(score)}
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </G>
        </Svg>
        <View style={styles.scoreContainer}>
          <Text style={styles.scoreValue}>{score}</Text>
          <Text style={styles.scoreLabel}>{getScoreLabel(score)}</Text>
        </View>
        <View style={styles.scaleContainer}>
          <Text style={styles.scaleText}>0</Text>
          <Text style={styles.scaleText}>100</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  fork: {
    position: 'absolute',
    width: 4,
    height: 80,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    top: '20%',
  },
  knife: {
    position: 'absolute',
    width: 4,
    height: 80,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    top: '20%',
  },
  plateOuter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  svg: {
    position: 'absolute',
  },
  scoreContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreValue: {
    fontSize: 48,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  scoreLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  scaleContainer: {
    position: 'absolute',
    bottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '70%',
  },
  scaleText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
});
