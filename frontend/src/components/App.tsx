import Router from "./Router";
import { AuthProvider } from "../contexts/AuthContext";

const App = () => {
  return (
    <>
      <AuthProvider>
        <Router />
      </AuthProvider>
    </>
  );
};

export default App;
