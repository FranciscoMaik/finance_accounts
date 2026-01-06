import { formatCurrencyBRL } from '@/utils';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

interface ComponentAddProps {
  valueNew: number;
  setNewValue: (value: number) => void;
  valueCurrent: number;
  onClose: () => void;
}

export const ComponentAdd: React.FC<ComponentAddProps> = ({
  onClose,
  setNewValue,
  valueCurrent,
  valueNew,
}) => {
  function handleValueChange(text: string) {
    // Remove tudo que não é número
    const numbers = text.replace(/\D/g, '');
    if (numbers === '') {
      return { value: 0, formatted: '' };
    }

    // Converte para número e divide por 100 para ter centavos
    const numericValue = Number(numbers) / 100;

    // Formata como moeda brasileira
    const formatted = new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2,
    }).format(numericValue);

    return { value: numericValue, formatted: formatted };
  }

  return (
    <>
      <Text className="text-lg font-semibold mb-4 text-center">
        Adicionar valor ao valor anterior
      </Text>
      <View>
        <TextInput
          className="border border-gray-300 rounded-md p-3 mb-4 w-full text-base"
          value={handleValueChange(valueNew.toString()).formatted}
          onChangeText={(text: string) => setNewValue(handleValueChange(text).value)}
          keyboardType="numeric"
          placeholder="R$ 0,00"
        />

        <View>
          <TouchableOpacity className="bg-gray-200 py-3 rounded-lg" onPress={onClose}>
            <Text className="text-gray-700 text-center font-medium">Cancelar</Text>
          </TouchableOpacity>
        </View>
      </View>
      <Text className="mt-4 text-center">
        O novo valor será de {formatCurrencyBRL(valueNew + valueCurrent)}
      </Text>
    </>
  );
};
