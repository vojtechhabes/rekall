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
                background: "var(--color-container)",
                color: "var(--color-text)",
                borderRadius: "1rem",
                padding: "0.75rem",
                boxShadow: "none",
                border: "0.06rem solid var(--color-normal-stroke)",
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
              duration: 3000,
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
