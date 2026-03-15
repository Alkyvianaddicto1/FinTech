import { View, type ViewProps } from 'react-native';
import { useColorScheme } from '@/src/hooks/useColorScheme';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedView({ style, lightColor, darkColor, ...otherProps }: ThemedViewProps) {
  const colorScheme = useColorScheme();
  
  // Default backgrounds
  const backgroundColor = colorScheme === 'dark' 
    ? (darkColor ?? '#151718') 
    : (lightColor ?? '#fff');

  return <View style={[{ backgroundColor }, style]} {...otherProps} />;
}