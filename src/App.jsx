import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import TaskDashboard from './pages/TaskDashboard';

function App() {
  return (
    <ThemeProvider>
      <TaskDashboard />
    </ThemeProvider>
  );
}

export default App;
