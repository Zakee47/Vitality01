import { useState, useEffect } from 'react';
import { Dimensions, PixelRatio, Platform, ScaledSize } from 'react-native';

const BASE_WIDTH = 390;
const BASE_HEIGHT = 844;

const NOTHING_PHONE_PROFILES = {
  phone1: { width: 1080, height: 2400, screenSize: 6.55, ppi: 402 },
  phone2: { width: 1080, height: 2412, screenSize: 6.7, ppi: 394 },
  phone2a: { width: 1084, height: 2412, screenSize: 6.7, ppi: 394 },
  phone3: { width: 1260, height: 2800, screenSize: 6.67, ppi: 460 },
  phone3a: { width: 1080, height: 2400, screenSize: 6.77, ppi: 388 },
  cmfPhone1: { width: 1080, height: 2400, screenSize: 6.67, ppi: 395 },
} as const;

interface ResponsiveMetrics {
  width: number;
  height: number;
  isSmallDevice: boolean;
  isMediumDevice: boolean;
  isLargeDevice: boolean;
  isNothingPhone: boolean;
  scale: number;
  fontScale: number;
  horizontalScale: (size: number) => number;
  verticalScale: (size: number) => number;
  moderateScale: (size: number, factor?: number) => number;
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  fontSize: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
    xxxl: number;
  };
  borderRadius: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
    full: number;
  };
  iconSize: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  cardHeight: {
    sm: number;
    md: number;
    lg: number;
  };
  hitSlop: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

function getScreenMetrics() {
  const { width, height } = Dimensions.get('window');
  return { width, height };
}

function detectNothingPhone(width: number, height: number): boolean {
  const pixelRatio = PixelRatio.get();
  const actualWidth = width * pixelRatio;
  const actualHeight = height * pixelRatio;
  
  for (const profile of Object.values(NOTHING_PHONE_PROFILES)) {
    const widthMatch = Math.abs(actualWidth - profile.width) < 50;
    const heightMatch = Math.abs(actualHeight - profile.height) < 50;
    if (widthMatch && heightMatch) return true;
  }
  return false;
}

function createMetrics(width: number, height: number): ResponsiveMetrics {
  const isSmallDevice = width < 360;
  const isMediumDevice = width >= 360 && width < 414;
  const isLargeDevice = width >= 414;
  const isNothingPhone = detectNothingPhone(width, height);
  
  const scaleWidth = width / BASE_WIDTH;
  const scaleHeight = height / BASE_HEIGHT;
  const scale = Math.min(scaleWidth, scaleHeight);
  
  const fontScale = PixelRatio.getFontScale();
  
  const horizontalScale = (size: number) => Math.round(size * scaleWidth);
  const verticalScale = (size: number) => Math.round(size * scaleHeight);
  const moderateScale = (size: number, factor: number = 0.5) => 
    Math.round(size + (horizontalScale(size) - size) * factor);

  const spacing = {
    xs: moderateScale(4),
    sm: moderateScale(8),
    md: moderateScale(12),
    lg: moderateScale(16),
    xl: moderateScale(24),
    xxl: moderateScale(32),
  };

  const fontSize = {
    xs: moderateScale(10),
    sm: moderateScale(12),
    md: moderateScale(14),
    lg: moderateScale(16),
    xl: moderateScale(20),
    xxl: moderateScale(24),
    xxxl: moderateScale(32),
  };

  const borderRadius = {
    sm: moderateScale(4),
    md: moderateScale(8),
    lg: moderateScale(12),
    xl: moderateScale(16),
    full: 9999,
  };

  const iconSize = {
    sm: moderateScale(16),
    md: moderateScale(20),
    lg: moderateScale(24),
    xl: moderateScale(32),
  };

  const cardHeight = {
    sm: verticalScale(80),
    md: verticalScale(120),
    lg: verticalScale(160),
  };

  const minHitSlop = isSmallDevice ? 8 : 12;
  const hitSlop = {
    top: minHitSlop,
    bottom: minHitSlop,
    left: minHitSlop,
    right: minHitSlop,
  };

  return {
    width,
    height,
    isSmallDevice,
    isMediumDevice,
    isLargeDevice,
    isNothingPhone,
    scale,
    fontScale,
    horizontalScale,
    verticalScale,
    moderateScale,
    spacing,
    fontSize,
    borderRadius,
    iconSize,
    cardHeight,
    hitSlop,
  };
}

export function useResponsive(): ResponsiveMetrics {
  const [metrics, setMetrics] = useState<ResponsiveMetrics>(() => {
    const { width, height } = getScreenMetrics();
    return createMetrics(width, height);
  });

  useEffect(() => {
    const handleChange = ({ window }: { window: ScaledSize }) => {
      setMetrics(createMetrics(window.width, window.height));
    };

    const subscription = Dimensions.addEventListener('change', handleChange);
    
    return () => {
      subscription.remove();
    };
  }, []);

  return metrics;
}

export function getResponsiveValue<T>(
  metrics: ResponsiveMetrics,
  values: { small?: T; medium?: T; large?: T; default: T }
): T {
  if (metrics.isSmallDevice && values.small !== undefined) return values.small;
  if (metrics.isMediumDevice && values.medium !== undefined) return values.medium;
  if (metrics.isLargeDevice && values.large !== undefined) return values.large;
  return values.default;
}

export const wp = (percentage: number): number => {
  const { width } = Dimensions.get('window');
  return Math.round((percentage * width) / 100);
};

export const hp = (percentage: number): number => {
  const { height } = Dimensions.get('window');
  return Math.round((percentage * height) / 100);
};

export const normalize = (size: number, based: 'width' | 'height' = 'width'): number => {
  const { width, height } = Dimensions.get('window');
  const scale = based === 'height' ? height / BASE_HEIGHT : width / BASE_WIDTH;
  const newSize = size * scale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};
