import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Auth from "./pages/Auth";
import AdminLayout from "./pages/AdminLayout";
import Users from "./pages/Users";
import CategoryManager from "./pages/CategoryManager";
import CreateCourse from "./pages/CreateCourse";
import SectionManager from "./pages/SectionManager";
import AnnouncementOperations from "./components/Announcement/AnnouncementOperations";
import { clearAuthStorage, isTokenValid } from "./utils/auth";

// Blocks access to admin pages if there's no valid token — clears stale storage and bounces to login.
function ProtectedRoute({ children }) {
  if (!isTokenValid()) {
    clearAuthStorage();
    return <Navigate to="/" replace />;
  }
  return children;
}

// Blocks access to the login page if already logged in with a valid token — bounces to admin,
// and `replace` means the login page never sits in history to "go back" to.
function PublicRoute({ children }) {
  if (!isTokenValid()) {
    if (localStorage.length > 0 || sessionStorage.length > 0) {
      clearAuthStorage();
    }
    return children;
  }
  return <Navigate to="/admin" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <PublicRoute>
              <Auth />
            </PublicRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="users" element={<Users />} />
          <Route path="categories" element={<CategoryManager />} />
          <Route path="create-course" element={<CreateCourse />} />
          <Route path="sections" element={<SectionManager />} />
          <Route path="announcements" element={<AnnouncementOperations />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;