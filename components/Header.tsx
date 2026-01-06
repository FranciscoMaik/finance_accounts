import { Feather, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const Header: React.FC<{ title: string; goBack: boolean; information?: () => void }> = ({
  title,
  goBack,
  information,
}) => {
  const router = useRouter();
  const inset = useSafeAreaInsets();

  const handleGoBack = () => {
    router.back();
  };
  return (
    <View
      style={{ paddingTop: inset.top + 24, paddingBottom: inset.bottom, paddingHorizontal: 20 }}
      className="flex-row items-center gap-4 bg-blue-500 justify-between"
    >
      <View className="flex-row items-center gap-4">
        {goBack && (
          <TouchableOpacity onPress={handleGoBack}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
        )}
        <Text className="text-xl font-semibold text-white">{title}</Text>
      </View>
      {information && (
        <TouchableOpacity onPress={information}>
          <Feather name="info" size={22} color="white" />
        </TouchableOpacity>
      )}
    </View>
  );
};
