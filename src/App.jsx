import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';

import SearchScholarships from './pages/student/SearchScholarships';
import ApplicationForm from './pages/student/ApplicationForm';
import StudentDashboard from './pages/student/StudentDashboard';
import StudentProfile from './pages/student/StudentProfile';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageListings from './pages/admin/ManageListings';

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/student/search" replace />} />

          {/* Student Routes */}
          <Route path="/student/search" element={<SearchScholarships />} />
          <Route path="/student/apply/:id" element={<ApplicationForm />} />
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/profile" element={<StudentProfile />} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/listings" element={<ManageListings />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
