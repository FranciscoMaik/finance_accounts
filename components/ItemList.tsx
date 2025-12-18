import React, { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

interface ItemListProps {
  title: string;
  value: number;
}

export const ItemList = ({ title, value }: ItemListProps) => {
  const [valueItem, setValueItem] = useState<number>(value);
  const handleChange = (text: string) => {
    const numericValue = parseFloat(text.replace(',', '.'));
    if (!isNaN(numericValue)) {
      setValueItem((prev) => prev + numericValue);
    } else {
      setValueItem((prev) => prev - 1);
    }
  };

  const handleSum = () => {
    setValueItem((prev) => prev + 1);
  };

  const handleSubtract = () => {
    setValueItem((prev) => prev - 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={valueItem.toString()}
        onChangeText={handleChange}
        placeholder="Valor"
      />
      <View style={styles.buttonContainer}>
        <Button title="Somar" onPress={handleSum} />
        <Button title="Subtrair" onPress={handleSubtract} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
    marginVertical: 8,
    alignItems: 'center',
    elevation: 2,
    gap: 12,
  },
  title: {
    fontSize: 18,
    marginBottom: 8,
  },
  input: {
    width: 100,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    padding: 8,
    textAlign: 'center',
    marginBottom: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    justifyContent: 'space-between',
  },
});
