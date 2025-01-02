import { BrowserRouter, Route, Routes } from "react-router";

import Auth from "../pages/Auth";
import Dashboard from "../pages/Dashboard";
import FolderPage from "../pages/FolderPage";
import SetPage from "../pages/SetPage";
import MyAccount from "../pages/MyAccount";
import EditSet from "../pages/EditSet";
import LearnSet from "../pages/LearnSet";
import Search from "../pages/Search";

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="auth" element={<Auth />} />
        <Route index element={<Dashboard />} />
        <Route path="search" element={<Search />} />
        <Route path="folder" element={<FolderPage />} />
        <Route path="set" element={<SetPage />} />
        <Route path="account" element={<MyAccount />} />
        <Route path="set/edit" element={<EditSet />} />
        <Route path="set/learn" element={<LearnSet />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
