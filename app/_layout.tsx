import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform, View, StyleSheet, Dimensions } from 'react-native';
import 'react-native-reanimated';
import { NothingColors } from '@/constants/Colors';

const MAX_MOBILE_WIDTH = 430;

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
  const { width } = Dimensions.get('window');
  const shouldConstrain = Platform.OS === 'web' && width > MAX_MOBILE_WIDTH;

  if (!shouldConstrain) {
    return <View style={styles.fullContainer}>{children}</View>;
  }

  return (
    <View style={styles.outerContainer}>
      <View style={styles.mobileFrame}>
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
    width: MAX_MOBILE_WIDTH,
    height: '100%',
    maxHeight: 932,
    backgroundColor: NothingColors.background,
    overflow: 'hidden',
    ...(Platform.OS === 'web' ? {
      boxShadow: '0 0 60px rgba(255, 0, 0, 0.1)',
    } : {}),
  },
});
