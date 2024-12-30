import { BrowserRouter, Route, Routes } from "react-router";

import Auth from "../pages/Auth";
import Dashboard from "../pages/Dashboard";
import NormalLayout from "./layouts/NormalLayout";
import FolderPage from "../pages/FolderPage";

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="auth" element={<Auth />} />
        <Route element={<NormalLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="folder" element={<FolderPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
