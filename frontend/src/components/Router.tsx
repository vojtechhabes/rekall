import { BrowserRouter, Route, Routes } from "react-router";

import Auth from "../pages/Auth";
import Dashboard from "../pages/Dashboard";
import FolderPage from "../pages/FolderPage";
import SetPage from "../pages/SetPage";
import MyAccount from "../pages/MyAccount";

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="auth" element={<Auth />} />
        <Route index element={<Dashboard />} />
        <Route path="folder" element={<FolderPage />} />
        <Route path="set" element={<SetPage />} />
        <Route path="account" element={<MyAccount />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
