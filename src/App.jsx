import { useState } from 'react';
import Home from './components/Home';
import ItemsPage from './components/ItemsPage';
import UsersPage from './components/UsersPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch(currentPage) {
      case 'items':
        return <ItemsPage setCurrentPage={setCurrentPage} />;
      case 'users':
        return <UsersPage setCurrentPage={setCurrentPage} />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="App">
      {renderPage()}
    </div>
  );
}

export default App;