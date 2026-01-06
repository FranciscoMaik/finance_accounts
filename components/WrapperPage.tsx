import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Header } from './Header';

export const WrapperPage = ({
  children,
  title,
  goBack,
  information,
}: {
  children: React.ReactNode;
  title: string;
  goBack: boolean;
  information?: () => void;
}) => {
  const inset = useSafeAreaInsets();
  return (
    <>
      <Header title={title} goBack={goBack} information={information} />
      <View style={{ paddingTop: 24, paddingBottom: inset.bottom, paddingHorizontal: 20, flex: 1 }}>
        {children}
      </View>
    </>
  );
};
