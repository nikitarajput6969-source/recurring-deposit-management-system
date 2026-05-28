import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Dash from "./Dash";
import { UserProvider } from "./AuthContext";

function App() {
  return (
     <UserProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dash/>} />
      </Routes>
    </BrowserRouter>
    </UserProvider>
  );
}

export default App;