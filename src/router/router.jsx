
import { createBrowserRouter, Navigate } from 'react-router-dom';
import Home from '../pages/Home';
import About from '../pages/About';
import Services from '../pages/Services';
import CareTips from '../pages/CareTips';
import Contact from '../pages/Contact';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import MainLayout from '../layout/MainLayout';
import DashboardLayout from '../layout/DashboardLayout';
import PatientDashboard from '../pages/patient/PatientDashboard';
import PatientAppointments from '../pages/patient/PatientAppointments';
import PatientVitals from '../pages/patient/PatientVitals';
import PatientProfile from '../pages/patient/PatientProfile';
import PatientSeniorLiving from '../pages/patient/PatientSeniorLiving';
import SeniorLivingDetails from '../pages/patient/SeniorLivingDetails';
import NurseDashboard from '../pages/nurse/NurseDashboard';
import NursePortal from '../pages/nurse/NursePortal';
import NurseProfile from '../pages/nurse/NurseProfile';
import OahDashboard from '../pages/oah/OahDashboard';
import OahPortal from '../pages/oah/OahPortal';

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "services", element: <Services /> },
      { path: "care-tips", element: <CareTips /> },
      { path: "contact", element: <Contact /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
    ]
  },
  {
    path: "/patient",
    element: <DashboardLayout requiredRole="patient" />,
    children: [
      { path: "dashboard", element: <PatientDashboard /> },
      { path: "appointments", element: <PatientAppointments /> },
      { path: "vitals", element: <PatientVitals /> },
      { path: "profile", element: <PatientProfile /> },
      { path: "senior-living", element: <PatientSeniorLiving /> },
      { path: "senior-living/:id", element: <SeniorLivingDetails /> },
    ]
  },
  {
    path: "/nurse",
    element: <DashboardLayout requiredRole="nurse" />,
    children: [
      { path: "dashboard", element: <NurseDashboard /> },
      { path: "portal", element: <NursePortal /> },
      { path: "profile", element: <NurseProfile /> },
    ]
  },
  {
    path: "/oah",
    element: <DashboardLayout requiredRole="oah_manager" />,
    children: [
      { path: "dashboard", element: <OahDashboard /> },
      { path: "portal", element: <OahPortal /> },
    ]
  },
  {
    path: "*",
    element: <Navigate to="/" replace />
  }
]);

export default router;
