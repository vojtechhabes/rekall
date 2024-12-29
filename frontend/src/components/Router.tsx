import { BrowserRouter, Route, Routes } from "react-router";

import Auth from "../pages/Auth";
import Dashboard from "../pages/Dashboard";
import NormalLayout from "./layouts/NormalLayout";

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="auth" element={<Auth />} />
        <Route element={<NormalLayout />}>
          <Route index element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
