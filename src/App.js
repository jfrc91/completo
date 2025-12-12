import React from "react";
import UsersTableView from "./components/UsersTableView";
import ZajunaLayout from "./layout/ZajunaLayout";
import { Routes, Route } from "react-router-dom";
import UserFormPage from "./pages/UserFormPage";
import UserEditPage from "./pages/UserEditPage";
import UsersPage from "./pages/UsersPage";
import AccountsPage from "./pages/AccountsPage";
import CoursesPage from "./pages/CoursesPage";
import CoursesManagePage from "./pages/CoursesManagePage";
import CategoryCreatePage from "./pages/CategoryCreatePage";
import CourseCreatePage from "./pages/CourseCreatePage";
import EnrolledUsersPage from "./pages/EnrolledUsersPage";
import UserDeleteConfirmPage from "./pages/UserDeleteConfirmPage";

function App() {
  return (
    <ZajunaLayout>
      <Routes>
        <Route path="/" element={<UsersTableView />} />
        <Route path="/usuarios" element={<UsersTableView />} />
        <Route path="/usuarios/eliminar/:userId" element={<UserDeleteConfirmPage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/users/accounts" element={<AccountsPage />} />
        <Route path="/users/new" element={<UserFormPage />} />
        <Route path="/users/:id/edit" element={<UserEditPage />} />
        <Route path="/courses" element={<CoursesPage />} />
  <Route path="/courses/manage" element={<CoursesManagePage />} />
  <Route path="/courses/categories/new" element={<CategoryCreatePage />} />
  <Route path="/courses/new" element={<CourseCreatePage />} />
        <Route path="/courses/:id/enrolled" element={<EnrolledUsersPage />} />
      </Routes>
    </ZajunaLayout>
  );
}

export default App;

