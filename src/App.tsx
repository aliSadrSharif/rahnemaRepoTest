import BaseLayout from "./components/BaseLayout";
import SignupAndLogin from "./components/SignupAndLogin";

function App() {
  return (
    <div dir="rtl" >
      <BaseLayout>
        <SignupAndLogin />
      </BaseLayout>
    </div>
  );
}

export default App;
