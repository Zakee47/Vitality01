import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import { NothingColors } from '@/constants/Colors';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'large',
  disabled = false,
  loading = false,
  icon,
  style,
  textStyle,
  fullWidth = true,
}: ButtonProps) {
  const buttonStyles: ViewStyle[] = [styles.button];
  const textStyles: TextStyle[] = [styles.text];

  if (size === 'small') {
    buttonStyles.push(styles.buttonSmall);
    textStyles.push(styles.textSmall);
  } else if (size === 'medium') {
    buttonStyles.push(styles.buttonMedium);
    textStyles.push(styles.textMedium);
  } else {
    buttonStyles.push(styles.buttonLarge);
    textStyles.push(styles.textLarge);
  }

  if (variant === 'primary') {
    buttonStyles.push(styles.buttonPrimary);
    textStyles.push(styles.textPrimary);
  } else if (variant === 'secondary') {
    buttonStyles.push(styles.buttonSecondary);
    textStyles.push(styles.textSecondary);
  } else if (variant === 'outline') {
    buttonStyles.push(styles.buttonOutline);
    textStyles.push(styles.textOutline);
  } else if (variant === 'ghost') {
    buttonStyles.push(styles.buttonGhost);
    textStyles.push(styles.textGhost);
  } else if (variant === 'accent') {
    buttonStyles.push(styles.buttonAccent);
    textStyles.push(styles.textAccent);
  }

  if (disabled) {
    buttonStyles.push(styles.buttonDisabled);
    textStyles.push(styles.textDisabled);
  }

  if (fullWidth) {
    buttonStyles.push(styles.fullWidth);
  }

  if (style) {
    buttonStyles.push(style);
  }

  if (textStyle) {
    textStyles.push(textStyle);
  }

  return (
    <TouchableOpacity
      style={buttonStyles}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator 
          color={variant === 'primary' || variant === 'accent' ? NothingColors.background : NothingColors.text} 
          size="small" 
        />
      ) : (
        <>
          {icon}
          <Text style={textStyles}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 50,
  },
  buttonSmall: {
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  buttonMedium: {
    paddingVertical: 14,
    paddingHorizontal: 28,
  },
  buttonLarge: {
    paddingVertical: 18,
    paddingHorizontal: 36,
  },
  buttonPrimary: {
    backgroundColor: NothingColors.text,
  },
  buttonSecondary: {
    backgroundColor: NothingColors.card,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: NothingColors.textSecondary,
  },
  buttonGhost: {
    backgroundColor: 'transparent',
  },
  buttonAccent: {
    backgroundColor: NothingColors.accent,
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  fullWidth: {
    width: '100%',
  },
  text: {
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  textSmall: {
    fontSize: 14,
  },
  textMedium: {
    fontSize: 15,
  },
  textLarge: {
    fontSize: 16,
  },
  textPrimary: {
    color: NothingColors.background,
  },
  textSecondary: {
    color: NothingColors.text,
  },
  textOutline: {
    color: NothingColors.text,
  },
  textGhost: {
    color: NothingColors.text,
  },
  textAccent: {
    color: NothingColors.text,
  },
  textDisabled: {
    color: NothingColors.textMuted,
  },
});
