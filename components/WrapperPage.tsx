import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const WrapperPage = ({ children }: { children: React.ReactNode }) => {
  const inset = useSafeAreaInsets();
  return (
    <View style={{ paddingTop: 24, paddingBottom: inset.bottom, paddingHorizontal: 20, flex: 1 }}>
      {children}
    </View>
  );
};
