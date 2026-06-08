import { View, type ViewProps } from 'react-native';

export type ThemedViewProps = ViewProps & {
  className?: string;
};

export function ThemedView({ style, className = '', ...otherProps }: ThemedViewProps) {
  const defaultBg = className.includes('bg-') ? '' : 'bg-white dark:bg-gray-900';

  return <View className={`${defaultBg} ${className}`} style={style} {...otherProps} />;
}

