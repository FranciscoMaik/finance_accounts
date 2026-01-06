import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Header } from './Header';

export const WrapperPage = ({
  children,
  title,
  goBack,
}: {
  children: React.ReactNode;
  title: string;
  goBack: boolean;
}) => {
  const inset = useSafeAreaInsets();
  return (
    <>
      <Header title={title} goBack={goBack} />
      <View style={{ paddingTop: 24, paddingBottom: inset.bottom, paddingHorizontal: 20, flex: 1 }}>
        {children}
      </View>
    </>
  );
};
