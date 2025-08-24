import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SignupAndLogin from "./Pages/SignupAndLogin/SignupAndLogin";
import UserProfile from "./Pages/Profile/UserProfile";
import { TokenProvider } from "./TokenContext";import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  const queryClient = new QueryClient();  
  return (
    <QueryClientProvider client={queryClient}>
      <TokenProvider>
        <div dir="rtl">
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<SignupAndLogin />} />
              <Route path="/Profile" element={<UserProfile />} />
            </Routes>
          </BrowserRouter>
        </div>
      </TokenProvider>
    </QueryClientProvider>
  );
}

export default App;
