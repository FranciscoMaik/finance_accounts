import { useState } from 'react';
import { Modal, View } from 'react-native';
import { ComponentAdd } from './ComponentAdd';
import { ComponentEdit } from './ComponentEdit';
import { ComponentNothing } from './ComponentNothing';
import { ComponentSub } from './ComponentSub';
import type { TypeOptions } from './typeOptions';

interface EditItemModalProps {
  open: boolean;
  onClose: () => void;
  valueCurrent: number;
  valueNew: number;
  setNewValue: (value: number) => void;
}

export const EditItemModal: React.FC<EditItemModalProps> = ({
  open,
  onClose,
  valueCurrent,
  valueNew,
  setNewValue,
}) => {
  const [options, setOptions] = useState<{ type: TypeOptions }>({
    type: 'nothing',
  });

  function handleChangeOption(option: TypeOptions) {
    setOptions({ type: option });
  }

  function handleClose() {
    setOptions({ type: 'nothing' });
    onClose();
  }

  return (
    <Modal visible={open} animationType="slide" transparent={true} onRequestClose={onClose}>
      <View className="flex-1 justify-center items-center bg-black/40">
        <View className="bg-white rounded-lg p-6 w-11/12 max-w-md">
          {options.type === 'nothing' && (
            <ComponentNothing handleChangeOption={handleChangeOption} onClose={handleClose} />
          )}
          {options.type === 'add' && (
            <ComponentAdd
              valueNew={valueNew}
              setNewValue={setNewValue}
              valueCurrent={valueCurrent}
              onClose={handleClose}
            />
          )}
          {options.type === 'edit' && <ComponentEdit onClose={handleClose} />}
          {options.type === 'sub' && <ComponentSub onClose={handleClose} />}
        </View>
      </View>
    </Modal>
  );
};
