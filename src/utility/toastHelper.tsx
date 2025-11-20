import toast, { Toaster } from 'react-hot-toast';

export const showSuccessToast = (message: string) => {
  toast.success(message);
};

export const showErrorToast = (message: string) => {
  toast.error(message);
};

export const ToastContainer = () => {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={8}
      containerClassName=""
      containerStyle={{}}
      toastOptions={{
        className: '',
        duration: 5000,
        style: {
          background: '#363636',
          color: '#fff',
        },

        success: {
          duration: 3000,
          style: {
            background: '#363636',
            color: '#4aed88',
          },
          iconTheme: {
            primary: '#4aed88',
            secondary: '#fff',
          },
        },

        error: {
          duration: 4000,
          style: {
            background: '#363636',
            color: '#ff4b4b',
          },
          iconTheme: {
            primary: '#ff4b4b',
            secondary: '#fff',
          },
        },
      }}
    />
  );
};
