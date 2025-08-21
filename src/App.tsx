import BaseLayout from "./components/BaseLayout";
import SignupAndLogin from "./components/SignupAndLogin";
import UserProfile from "./components/UserProfile";

function App() {
  return (
    <div dir="rtl">
      {/* <BaseLayout>
        <SignupAndLogin />
      </BaseLayout> */}
      <UserProfile />
    </div>
  );
}

export default App;
