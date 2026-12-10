import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import Home from './pages/home';

function App() {
  return (
    <div className="App">
      <Home />
      <ToastContainer position="top-right" autoClose={4000} closeOnClick pauseOnHover />
    </div>
  );
}

export default App;
