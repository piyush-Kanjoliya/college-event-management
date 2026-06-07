import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import EventsList from "./pages/EventsList";
import EventDetail from "./pages/EventDetail";
import StudentDashboard from "./pages/student/StudentDashboard";
import MyRegistrations from "./pages/student/MyRegistrations";
import EditProfile from "./pages/student/EditProfile";
import OrganizerDashboard from "./pages/organizer/OrganizerDashboard";
import CreateEvent from "./pages/organizer/CreateEvent";
import MyEvents from "./pages/organizer/MyEvents";
import EventRegistrations from "./pages/organizer/EventRegistrations";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageEvents from "./pages/admin/ManageEvents";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <div className="w-full min-h-screen">
      <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/events" element={<EventsList />} />
      <Route path="/events/:id" element={<EventDetail />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

      {/* Student Routes */}
      <Route path="/student/dashboard" element={
        <ProtectedRoute allowedRoles={["student"]}>
          <StudentDashboard />
        </ProtectedRoute>
      } />
      <Route path="/student/registrations" element={
        <ProtectedRoute allowedRoles={["student"]}>
          <MyRegistrations />
        </ProtectedRoute>
      } />
      <Route path="/student/profile" element={
        <ProtectedRoute allowedRoles={["student"]}>
          <EditProfile />
        </ProtectedRoute>
      } />

      {/* Organizer Routes */}
      <Route path="/organizer/dashboard" element={
        <ProtectedRoute allowedRoles={["organizer"]}>
          <OrganizerDashboard />
        </ProtectedRoute>
      } />
      <Route path="/organizer/create-event" element={
        <ProtectedRoute allowedRoles={["organizer"]}>
          <CreateEvent />
        </ProtectedRoute>
      } />
      <Route path="/organizer/events" element={
        <ProtectedRoute allowedRoles={["organizer"]}>
          <MyEvents />
        </ProtectedRoute>
      } />
      <Route path="/organizer/events/:eventId/registrations" element={
        <ProtectedRoute allowedRoles={["organizer"]}>
          <EventRegistrations />
        </ProtectedRoute>
      } />

      {/* Admin Routes */}
      <Route path="/admin/dashboard" element={
        <ProtectedRoute allowedRoles={["admin"]}>
          <AdminDashboard />
        </ProtectedRoute>
      } />
      <Route path="/admin/users" element={
        <ProtectedRoute allowedRoles={["admin"]}>
          <ManageUsers />
        </ProtectedRoute>
      } />
      <Route path="/admin/events" element={
        <ProtectedRoute allowedRoles={["admin"]}>
          <ManageEvents />
        </ProtectedRoute>
      } />
    </Routes>
    </div>
  );
}

export default App;
