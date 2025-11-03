// components/ui/AppButton.tsx
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

type Variant = 'primary' | 'secondary';

type Props = {
  title: string;
  onPress: () => void;
  variant?: Variant;
  fullWidth?: boolean;
  style?: ViewStyle;
  disabled?: boolean;
};

export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  fullWidth = true,
  style,
  disabled = false,
}: Props) {
  const scheme = useColorScheme();
  const palette = Colors[scheme ?? 'light'];
  const s = styles(palette.tint, palette.background);

  const base = [
    s.base,
    variant === 'primary' && s.primary,
    variant === 'secondary' && s.secondary,
    fullWidth && s.fullWidth,
    disabled && s.disabledBtn,
    style,
  ];

  const txt = [
    s.textBase,
    variant === 'primary' ? s.textOnPrimary : s.textPrimary,
    disabled && s.disabledTxt,
  ];

  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [...base, pressed && !disabled && s.pressed]}
      android_ripple={{ color: '#00000022' }}
    >
      <Text style={txt}>{title}</Text>
    </Pressable>
  );
}

const styles = (tint: string, bg: string) =>
  StyleSheet.create({
    base: {
      height: 48,  
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 16,
      marginVertical: 8,
      elevation: 3,
      shadowColor: '#000',
      shadowOpacity: 0.15,
      shadowOffset: { width: 0, height: 2 },
      shadowRadius: 4,
    },
    fullWidth: { alignSelf: 'stretch' },

    primary: { backgroundColor: tint },
    secondary: {
      backgroundColor: bg,
      borderWidth: 1.25,
      borderColor: tint,
    },

    textBase: { fontSize: 15, fontWeight: '700', letterSpacing: 0.2 },
    textOnPrimary: { color: '#fff' },
    textPrimary: { color: tint },

    pressed: { opacity: 0.88, transform: [{ scale: 0.996 }] },

    disabledBtn: { opacity: 0.55 },
    disabledTxt: { opacity: 0.9 },
  });

