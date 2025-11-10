import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Routing Components
import ProtectedRoute from './components/routing/ProtectedRoute';
import AdminRoute from './components/routing/AdminRoute';

// Layouts
import StudentLayout from './components/layout/StudentLayout';
import AdminLayout from './components/layout/AdminLayout';

// Auth Pages
import RegisterPage from './pages/auth/RegisterPage';
import LoginPage from './pages/auth/LoginPage';
import AdminLoginPage from './pages/auth/AdminLoginPage';

// Student Pages
import DashboardPage from './pages/student/DashboardPage';
import IdeaSubmissionPage from './pages/student/IdeaSubmissionPage';
import ProfilePage from './pages/student/ProfilePage';

// Admin Pages
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AddEventPage from './pages/admin/AddEventPage'; // <-- IMPORTED
import ManageEventsPage from './pages/admin/ManageEventsPage';
import EditEventPage from './pages/admin/EditEventPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
      <Routes>
        {/* Public Auth Routes */}
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<LoginPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />

        {/* Student Routes */}
        <Route element={<ProtectedRoute><StudentLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/submit-idea" element={<IdeaSubmissionPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
        
        {/* Admin Routes */}
        <Route element={<AdminRoute><AdminLayout /></AdminRoute>}>
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin/add-event" element={<AddEventPage />} /> {/* <-- NEW ROUTE */}
          // Inside the admin routes section
          <Route path="/admin/manage-events" element={<ManageEventsPage />} />
          <Route path="/admin/edit-event/:id" element={<EditEventPage />} />
        </Route>

        {/* Not Found Route */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;