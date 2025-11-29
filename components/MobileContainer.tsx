import React from 'react';
import { View, StyleSheet, Platform, Dimensions } from 'react-native';

const MAX_MOBILE_WIDTH = 430;

interface MobileContainerProps {
  children: React.ReactNode;
}

export function MobileContainer({ children }: MobileContainerProps) {
  const { width } = Dimensions.get('window');
  const shouldConstrain = Platform.OS === 'web' && width > MAX_MOBILE_WIDTH;

  if (!shouldConstrain) {
    return <>{children}</>;
  }

  return (
    <View style={styles.outerContainer}>
      <View style={styles.mobileFrame}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileFrame: {
    width: MAX_MOBILE_WIDTH,
    height: '100%',
    maxHeight: 932,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    borderRadius: Platform.OS === 'web' ? 0 : 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 8,
  },
});
