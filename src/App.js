import { useEffect, useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import Home from './pages/home';
import Signup from './pages/auth/signup';
import Signin from './pages/auth/signin';
import Terms from './pages/terms/terms';
import Privacy from './pages/terms/privacy';
import OTPVerification from './pages/auth/OTP_Verification';

function App() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <div className="App">
      {hash === '#signup' ? <Signup /> : hash === '#signin' ? <Signin /> : hash === '#otp' ? <OTPVerification /> : hash === '#terms' ? <Terms /> : hash === '#privacy' ? <Privacy /> : <Home />}
      <ToastContainer position="top-right" autoClose={4000} closeOnClick pauseOnHover />
    </div>
  );
}

export default App;
