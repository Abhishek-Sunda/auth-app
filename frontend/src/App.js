import {Routes, Route, Navigate} from 'react-router-dom'
import './App.css';
import Login from './pages/Login';
import Home from './pages/Home';
import SignUp from './pages/SignUp';


function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/signup" />} />
      
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/signup" element={<SignUp />} />
    </Routes>
  );
}

export default App;
