import React from "react";
import UsersTableView from "./components/UsersTableView";
import ZajunaLayout from "./layout/ZajunaLayout";
import ProtectedRoute from "./components/ProtectedRoute";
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
import LandingPage from "./pages/LandingPage";

function App() {
  return (
    <Routes>
      {/* Ruta raíz pública: Landing Page */}
      <Route path="/" element={<LandingPage />} />
      
      {/* Rutas del LMS protegidas - requieren autenticación */}
      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <ZajunaLayout>
              <Routes>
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
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;

