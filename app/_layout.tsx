import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform, View, StyleSheet, Dimensions, useWindowDimensions } from 'react-native';
import 'react-native-reanimated';
import { NothingColors } from '@/constants/Colors';

const NOTHING_PHONE_WIDTHS = {
  min: 360,
  phone1: 393,
  phone2: 412,
  phone2a: 412,
  phone3: 420,
  max: 430,
};

const NothingTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: NothingColors.accent,
    background: NothingColors.background,
    card: NothingColors.card,
    text: NothingColors.text,
    border: NothingColors.border,
  },
};

function MobileContainer({ children }: { children: React.ReactNode }) {
  const { width, height } = useWindowDimensions();
  const isWeb = Platform.OS === 'web';
  const shouldConstrain = isWeb && width > NOTHING_PHONE_WIDTHS.max;

  const getMobileWidth = () => {
    if (width <= NOTHING_PHONE_WIDTHS.min) return width;
    if (width <= NOTHING_PHONE_WIDTHS.phone1) return width;
    if (width <= NOTHING_PHONE_WIDTHS.phone2) return width;
    if (width <= NOTHING_PHONE_WIDTHS.max) return width;
    return NOTHING_PHONE_WIDTHS.max;
  };

  const getMobileHeight = () => {
    const aspectRatio = 20 / 9;
    const maxHeight = getMobileWidth() * aspectRatio;
    return Math.min(height * 0.95, maxHeight, 932);
  };

  if (!shouldConstrain) {
    return <View style={styles.fullContainer}>{children}</View>;
  }

  const mobileWidth = getMobileWidth();
  const mobileHeight = getMobileHeight();

  return (
    <View style={styles.outerContainer}>
      <View style={[
        styles.mobileFrame,
        {
          width: mobileWidth,
          maxHeight: mobileHeight,
        }
      ]}>
        {children}
      </View>
    </View>
  );
}

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    return null;
  }

  return (
    <ThemeProvider value={NothingTheme}>
      <MobileContainer>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style="light" />
      </MobileContainer>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  fullContainer: {
    flex: 1,
    backgroundColor: NothingColors.background,
  },
  outerContainer: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileFrame: {
    height: '100%',
    backgroundColor: NothingColors.background,
    overflow: 'hidden',
    borderRadius: Platform.OS === 'web' ? 40 : 0,
    ...(Platform.OS === 'web' ? {
      boxShadow: '0 0 60px rgba(255, 0, 0, 0.15)',
    } : {}),
  },
});
