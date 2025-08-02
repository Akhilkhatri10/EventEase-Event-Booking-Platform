import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Toaster } from "sonner";
import NavBar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import Login from "./components/Login";
import Register from "./components/Register";
import MyBookings from "./components/Bookings/MyBookings";
import AdminDashboard from "./components/admin/AdminDashboard";
import EventForm from "./components/Event/EventForm";
import EventDetail from "./components/Event/EventDetail";
import EventList from "./components/Event/EventList";
import ProtectedRoute from "./components/ProtectedRoute";


const Layout = ({ children }) => (
  <>
    <NavBar />
    <main className="p-4">{children}</main>
  </>
);

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Layout><LandingPage /></Layout>,
  },
  {
    path: "/login",
    element: <Layout><Login /></Layout>,
  },
  {
    path: "/register",
    element: <Layout><Register /></Layout>,
  },
  {
    path: "/my-bookings",
    element: (
      <ProtectedRoute>
        <Layout><MyBookings /></Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/dashboard",
    element: (
      <ProtectedRoute adminOnly>
        <Layout><AdminDashboard /></Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/create-event",
    element: (
      <ProtectedRoute adminOnly>
        <Layout><EventForm /></Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/event/:id",
    element: <Layout><EventDetail /></Layout>,
  },
  {
    path: "/events",
    element: <Layout><EventList /></Layout>,
  },
]);

function App() {
  return (
    <>
      <Toaster richColors position="top-center" />
      <RouterProvider router={appRouter} />
    </>
  );
}

export default App;
