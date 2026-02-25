import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import AdminLogin from "./pages/AdminLogin";
import AddProfile from "./pages/profiles/AddProfile";
import ViewProfiles from "./pages/profiles/ViewProfiles";
import ProtectedRoute from "./components/ProtectedRoute";
import ProfileDetails from "./pages/profiles/ProfileDetails";
import AddCaste from "./pages/caste/AddCaste";
import ViewCaste from "./pages/caste/ViewCaste";
import EditCaste from "./pages/caste/EditCaste";
import AddEducation from "./pages/education/AddEducation";
import ViewEducation from "./pages/education/ViewEducation";
import EditEducation from "./pages/education/EditEducation";
import AddZodiac from "./pages/zodiac/AddZodiac";
import ViewZodiac from "./pages/zodiac/ViewZodiac";
import EditZodiac from "./pages/zodiac/EditZodiac";
import AddLocation from "./pages/location/AddLocation";
import ViewLocation from "./pages/location/ViewLocation";
import EditLocation from "./pages/location/EditLocation";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<h1>Home</h1>} />

      <Route path="/admin" element={<AdminLogin />} />

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/dashboard/profiles/add"
        element={
          <ProtectedRoute>
            <AddProfile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/dashboard/profiles/view"
        element={
          <ProtectedRoute>
            <ViewProfiles />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/dashboard/profiles/view/:id"
        element={
          <ProtectedRoute>
            <ProfileDetails />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/dashboard/caste/add"
        element={
          <ProtectedRoute>
            <AddCaste />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/dashboard/caste/view"
        element={
          <ProtectedRoute>
            <ViewCaste />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/dashboard/caste/edit/:id"
        element={
          <ProtectedRoute>
            <EditCaste />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/dashboard/education/add"
        element={
          <ProtectedRoute>
            <AddEducation />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/dashboard/education/view"
        element={
          <ProtectedRoute>
            <ViewEducation />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/dashboard/education/edit/:id"
        element={
          <ProtectedRoute>
            <EditEducation />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/dashboard/zodiac/add"
        element={
          <ProtectedRoute>
            <AddZodiac />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/dashboard/zodiac/view"
        element={
          <ProtectedRoute>
            <ViewZodiac />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/dashboard/zodiac/edit/:id"
        element={
          <ProtectedRoute>
            <EditZodiac />
          </ProtectedRoute>
        }
      />
      <Route path="/admin/dashboard/location/add" element={<AddLocation />} />
      <Route path="/admin/dashboard/location/view" element={<ViewLocation />} />
      <Route
        path="/admin/dashboard/location/edit/:id"
        element={<EditLocation />}
      />
    </Routes>
  );
}
