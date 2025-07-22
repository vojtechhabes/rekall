import Router from "./Router";
import { Toaster } from "react-hot-toast";

import { AuthProvider } from "../contexts/AuthContext";
import { ContentProvider } from "../contexts/ContentContext";

const App = () => {
  return (
    <>
      <AuthProvider>
        <ContentProvider>
          <Toaster
            toastOptions={{
              style: {
                background: "var(--color-background)",
                border: "0.08rem solid var(--color-normal-stroke)",
                color: "var(--color-text)",
                borderRadius: "1rem",
                padding: "0.75rem",
                boxShadow: "none",
              },
              success: {
                iconTheme: {
                  primary: "var(--color-success)",
                  secondary: "white",
                },
              },
              error: {
                iconTheme: {
                  primary: "var(--color-danger)",
                  secondary: "white",
                },
              },
              duration: 2000,
              position: "bottom-center",
            }}
          />
          <Router />
        </ContentProvider>
      </AuthProvider>
    </>
  );
};

export default App;
