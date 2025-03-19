import Router from "./Router";
import { AuthProvider } from "../contexts/AuthContext";
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <>
      <AuthProvider>
        <Toaster />
        <Router />
      </AuthProvider>
    </>
  );
};

export default App;
