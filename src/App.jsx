import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { AuthProvider } from './contexts/AuthContext';
import { AnimationProvider } from './contexts/AnimationContext';
import Panel from './components/Sidebar/Panel';
import Sidebar from './components/Sidebar';
import AuthPage from './components/AuthPage';
import ConfigureListPage from './components/ConfigureListPage';
import ConfigurePage from './components/ConfigurePage';
import VariablePage from './components/VariablePage/VariablePage';


const App = () => {
  return (
    <AuthProvider>
      <AnimationProvider>
        <BrowserRouter>
          <Panel />
          <Sidebar />
          <Routes>
            <Route path="/" element={<AuthPage />} />
            
            <Route path='/configures' element={<ConfigureListPage />} />
            <Route path='/configures/:name' element={<ConfigurePage />} />
            <Route path='/configures/:name/variable/:variableName' element={<VariablePage />} />

            <Route path="*" element={<div>404 - Страница не найдена</div>} />
          </Routes>
        </BrowserRouter>
      </AnimationProvider>
    </AuthProvider>
  );
};

export default App;