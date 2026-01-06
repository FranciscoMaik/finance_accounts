import { Dimensions } from 'react-native';
import type { ToastManagerProps } from 'toastify-react-native/utils/interfaces';

export const settingsToast: Partial<ToastManagerProps> = {
  width: Dimensions.get('screen').width - 48,
  duration: 3000,
  style: {
    backgroundColor: '#ffffff',
    opacity: 1,
  },
  textStyle: {
    color: '#4D5A60',
    fontFamily: 'Roboto',
    fontSize: 12,
    flexWrap: 'wrap',
    maxWidth: '90%',
  },
  theme: 'light',
};
