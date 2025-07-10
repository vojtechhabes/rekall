import { BrowserRouter, Route, Routes } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import Header from "./design/Header";

import Auth from "../pages/Auth";
import Dashboard from "../pages/Dashboard";
import FolderPage from "../pages/FolderPage";
import SetPage from "../pages/SetPage";
import MyAccount from "../pages/MyAccount";
import EditSet from "../pages/EditSet";
import LearnSet from "../pages/LearnSet";
import Search from "../pages/Search";

const Router = () => {
  const { user } = useAuth();
  if (!user) {
    return (
      <BrowserRouter>
        <Routes>
          <Route index element={<Auth />} />
        </Routes>
      </BrowserRouter>
    );
  } else {
    return (
      <BrowserRouter>
        <Header />
        <Routes>
          <Route index element={<Dashboard />} />
          <Route path="search" element={<Search />} />
          <Route path="folder/:folderId" element={<FolderPage />} />
          <Route path="set/:setId" element={<SetPage />} />
          <Route path="account" element={<MyAccount />} />
          <Route path="set/:setId/edit" element={<EditSet />} />
          <Route path="set/:setId/learn" element={<LearnSet />} />
        </Routes>
      </BrowserRouter>
    );
  }
};

export default Router;
