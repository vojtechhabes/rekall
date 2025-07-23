import { createBrowserRouter, RouterProvider, Outlet } from "react-router";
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

const AuthenticatedLayout = () => {
  const { user } = useAuth();

  const { contentRef } = usePageTransition();

  if (!user) {
    return <Auth />;
  }

  return (
    <>
      <Header />
      <div ref={contentRef} className="app-content">
        <Outlet />
      </div>
    </>
  );
};

const RootLayout = () => {
  const { userIsLoading } = useAuth();

  if (userIsLoading) {
    return <></>;
  }

  return <Outlet />;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <AuthenticatedLayout />,
        children: [
          {
            index: true,
            element: <Dashboard />,
          },
          {
            path: "search",
            element: <Search />,
          },
          {
            path: "folder/:folderId",
            element: <FolderPage />,
          },
          {
            path: "set/:setId",
            element: <SetPage />,
          },
          {
            path: "account",
            element: <MyAccount />,
          },
          {
            path: "set/:setId/edit",
            element: <EditSet />,
          },
          {
            path: "set/:setId/learn",
            element: <LearnSet />,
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
