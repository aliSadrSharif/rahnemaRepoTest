import SignupAndLogin from "./Pages/SignupAndLogin/SignupAndLogin";
import UserProfile from "./Pages/Profile/UserProfile";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <div dir="rtl">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SignupAndLogin />} />
          <Route path="/Profile" element={<UserProfile />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
