import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import Navigation from "./components/Navigation";
import ProtectedRoute from "./components/ProtectedRoute";

import LoginPage from "./pages/LoginPage";
import ClassesPage from "./pages/ClassesPage";
import MyBookingPage from "./pages/MyBookingPage";

const AdminPanel = lazy(() => import("./pages/AdminPanel"));

function App() {
  return (
    <>
      <Navigation />

      <Suspense fallback={<p>Loading Admin Panel...</p>}>
        <Routes>
          <Route path="/" element={<LoginPage />} />

          <Route
            path="/classes"
            element={
              <ProtectedRoute>
                <ClassesPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-bookings"
            element={
              <ProtectedRoute>
                <MyBookingPage />
              </ProtectedRoute>
            }
          />

          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
