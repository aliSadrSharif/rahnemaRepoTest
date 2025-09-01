import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SignupAndLogin from "./Pages/SignupAndLogin/SignupAndLogin";
import UserProfile from "./Pages/Profile/UserProfile";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster, toast } from "sonner";
export const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div dir="rtl">
        <BrowserRouter>
          <Toaster position="top-right" />
          <Routes>
            <Route path="/" element={<SignupAndLogin />} />
            <Route path="/profile" element={<UserProfile />} />
          </Routes>
        </BrowserRouter>
      </div>
    </QueryClientProvider>
  );
}

export default App;
