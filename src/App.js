import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from './Pages/Login';
import Dashboard from './Pages/Dashboard';

import { LoginProvider } from "./LoginContext/LoginContext";
import Profile from "./Components/Profile/Profile";
function App() {

  return (
    <div className="App">

      <LoginProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </BrowserRouter>
      </LoginProvider>

    </div>

  )
}

export default App;
