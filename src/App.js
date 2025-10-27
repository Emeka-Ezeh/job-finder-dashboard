import { BrowserRouter as Router, Routes, Route , Link } from 'react-router-dom';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import JobDetails from './pages/JobDetails';
import AdminDashBoard from './pages/AdminDashBoard';
import { useAuth } from './context/AuthContext';

function LoginButton(){
   const { login } = useAuth();

   const handleLogin = () => {
    login({ name: 'Samuel', role: 'admin' });
   };
    return  <button onClick={handleLogin}>Login as Admin</button>
  
 
}


function App() {
  return(
    <Router>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/admin">Admin Dashboard</Link>
        <LoginButton />
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/job/:id" element={<JobDetails />} />
        <Route path="/admin" element={<AdminDashBoard />} />
      </Routes>
    </Router>
  ) 
}

export default App;
