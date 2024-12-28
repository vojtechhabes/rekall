import { BrowserRouter, Route, Routes } from "react-router";

import AuthLayout from "./layouts/AuthLayout";
import Auth from "../pages/Auth";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="auth" element={<Auth />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
