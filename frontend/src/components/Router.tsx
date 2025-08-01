import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  Navigate,
} from "react-router";
import { useAuth } from "../contexts/AuthContext";
import usePageTransition from "../hooks/usePageTransition";

import Header from "./design/Header";
import Auth from "../pages/Auth";
import Dashboard from "../pages/Dashboard";
import FolderPage from "../pages/FolderPage";
import SetPage from "../pages/SetPage";
import MyAccount from "../pages/MyAccount";
import EditSet from "../pages/EditSet";
import LearnSet from "../pages/LearnSet";
import Search from "../pages/Search";
import ErrorBoundary from "../pages/ErrorBoundary";

const RootLayout = () => {
  const { userIsLoading } = useAuth();

  if (userIsLoading) {
    return <></>;
  }

  return <Outlet />;
};

const AuthenticatedLayout = () => {
  const { contentRef } = usePageTransition();

  return (
    <>
      <Header />
      <div ref={contentRef} className="app-content">
        <Outlet />
      </div>
    </>
  );
};

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/auth" />;
  }

  return <>{children}</>;
};

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();

  if (user) {
    return <Navigate to="/" />;
  }

  return <>{children}</>;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      {
        path: "auth",
        element: (
          <PublicRoute>
            <Auth />
          </PublicRoute>
        ),
      },
      {
        path: "/",
        element: <AuthenticatedLayout />,
        children: [
          {
            index: true,
            element: (
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            ),
          },
          {
            path: "search",
            element: (
              <ProtectedRoute>
                <Search />
              </ProtectedRoute>
            ),
          },
          {
            path: "folder/:folderId",
            element: (
              <ProtectedRoute>
                <FolderPage />
              </ProtectedRoute>
            ),
          },
          {
            path: "set/:setId",
            element: (
              <ProtectedRoute>
                <SetPage />
              </ProtectedRoute>
            ),
          },
          {
            path: "account",
            element: (
              <ProtectedRoute>
                <MyAccount />
              </ProtectedRoute>
            ),
          },
          {
            path: "set/:setId/edit",
            element: (
              <ProtectedRoute>
                <EditSet />
              </ProtectedRoute>
            ),
          },
          {
            path: "set/:setId/learn",
            element: (
              <ProtectedRoute>
                <LearnSet />
              </ProtectedRoute>
            ),
          },
        ],
      },
    ],
  },
]);

const Router = () => {
  return <RouterProvider router={router} />;
};

export default Router;
