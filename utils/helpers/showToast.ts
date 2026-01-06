import { Toast } from 'toastify-react-native';

type ToastType = 'info' | 'success' | 'error' | 'warn';

interface ShowToastProps {
  message: string;
  type: ToastType;
}
export const showToast = ({ message, type }: ShowToastProps) => {
  return Toast[type](message);
};
