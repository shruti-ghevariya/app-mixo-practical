import { ConfigProvider, theme } from 'antd';
import { Toaster } from 'react-hot-toast';
import BookingsPage from './pages/BookingsPage';
import './App.css';

function App() {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: '#6366f1',
          borderRadius: 8,
          fontFamily: 'Inter, system-ui, Avenir, Helvetica, Arial, sans-serif',
        },
      }}
    >
      <div className="min-h-screen bg-slate-50">
        <BookingsPage />
        <Toaster position="top-right" />
      </div>
    </ConfigProvider>
  );
}

export default App;
