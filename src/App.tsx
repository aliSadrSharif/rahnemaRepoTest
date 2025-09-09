import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import SignupAndLogin from "./Pages/SignupAndLogin/SignupAndLogin";
import UserProfile from "./Pages/Profile/UserProfile";

import { Toaster } from "sonner";
import OthersProfile from "./Pages/OthersProfile/OthersProfile";
import SavedPage from "./Pages/Saved/SavedPage";
import MessagesPage from "./Pages/Messages/MessagesPage";
import NotificationsPage from "./Pages/Notifications/NotificationsPage";
import TaggedPage from "./Pages/Tagged/TaggedPage";
import ExplorePage from "./Pages/Explore/ExplorePage";
import SearchPage from "./Pages/Search/SearchPage";

export const queryClient = new QueryClient();

const hasToken = () => Boolean(localStorage.getItem("accessToken"));

const PrivateRoutes = () => {
  return hasToken() ? <Outlet /> : <Navigate to="/" replace />;
};

const PublicRoutes = () => {
  return hasToken() ? <Navigate to="/profile" replace /> : <Outlet />;
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div dir="rtl">
        <BrowserRouter>
          <Toaster position="top-right" />
          <Routes>
            <Route element={<PublicRoutes />}>
              <Route path="/" element={<SignupAndLogin />} />
              {/* <Route path="/dashboard" element={<UserProfile />} />
              <Route path="/saved" element={<SavedPage />} />
              <Route path="/messages" element={<MessagesPage />} />
              <Route path="/notifications" element={<NotificationsPage />} />
              <Route path="/tagged" element={<TaggedPage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/profile/:usernameId" element={<OthersProfile />} /> */}
            </Route>

            <Route element={<PrivateRoutes />}>
              <Route path="/dashboard" element={<UserProfile />} />
              <Route path="/saved" element={<SavedPage />} />
              <Route path="/messages" element={<MessagesPage />} />
              <Route path="/notifications" element={<NotificationsPage />} />
              <Route path="/tagged" element={<TaggedPage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/profile/:usernameId" element={<OthersProfile />} />
            </Route>

            <Route
              path="*"
              element={
                hasToken() ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
          </Routes>
        </BrowserRouter>
      </div>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
