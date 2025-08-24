import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import BaseLayout from "./components/BaseLayout";
import SignupAndLogin from "./components/SignupAndLogin";
import UserProfile from "./components/UserProfile";
import { TokenProvider } from "./TokenContext";
function App() {
  const queryClient = new QueryClient();  
  return (
    <QueryClientProvider client={queryClient}>
      <TokenProvider>
        <div dir="rtl">
          <BaseLayout>
          <SignupAndLogin />
        </BaseLayout>
          {/* <UserProfile /> */}
        </div>
      </TokenProvider>
    </QueryClientProvider>
  );
}

export default App;
