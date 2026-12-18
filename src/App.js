import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import Home from './pages/home';
import Signup from './pages/auth/signup';
import Signin from './pages/auth/signin';
import Terms from './pages/terms/terms';
import Privacy from './pages/terms/privacy';
import OTPVerification from './pages/auth/OTP_Verification';
import Dashboard from './pages/users/admins/dashboard';
import CategoriesBrands from './pages/users/admins/categories&brands';
import SpareParts from './pages/users/admins/spareparts';
import Sales from './pages/users/admins/sales';
import Employees from './pages/users/admins/employees';
import AdminTransactions from './pages/users/admins/transactions';
import AdminLoans from './pages/users/admins/loans';
import AdminExpenses from './pages/users/admins/expenses';
import AdminReports from './pages/users/admins/reports';
import Settings from './pages/users/admins/setting';
import Finances from './pages/users/admins/finances';

function PublicPages() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  if (hash === '#signup') return <Signup />;
  if (hash === '#signin') return <Signin />;
  if (hash === '#otp') return <OTPVerification />;
  if (hash === '#terms') return <Terms />;
  if (hash === '#privacy') return <Privacy />;
  return <Home />;
}

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/categories-brands" element={<CategoriesBrands />} />
          <Route path="/admin/spareparts" element={<SpareParts />} />
          <Route path="/admin/sales" element={<Sales />} />
          <Route path="/admin/employees" element={<Employees />} />
          <Route path="/admin/transactions" element={<AdminTransactions />} />
          <Route path="/admin/loans" element={<AdminLoans />} />
          <Route path="/admin/expenses" element={<AdminExpenses />} />
          <Route path="/admin/reports" element={<AdminReports />} />
          <Route path="/admin/finances" element={<Finances />} />
          <Route path="/admin/settings" element={<Settings />} />
          <Route path="*" element={<PublicPages />} />
        </Routes>
        <ToastContainer position="top-right" autoClose={4000} closeOnClick pauseOnHover />
      </div>
    </BrowserRouter>
  );
}

export default App;
