import React from "react";
import { ThemeProvider } from "./theme/ThemeProvider";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Syllabus from "./pages/Syllabus";
import Notes from "./pages/Notes";
import PYQs from "./pages/PYQs";
import Feedback from "./pages/Feedback";
import About from "./pages/About";
import Privacy from "./pages/Privacy";
import Contact from "./pages/Contact";
import Analytics from "./pages/Analytics";
import Faq from "./pages/Faq";
import Contribute from "./pages/Contribute";
import ScrollToTop from "./components/scrolltotop";
import MindMapEditor from "./pages/MindMapEditor";
import Profile from "./pages/Profile.js";
import SubmitFeedback from "./pages/SubmitFeedback";
import Todo from "./pages/Todo";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          {/* Navbar is hidden on login/register via CSS — it checks the route */}
          <NavbarWrapper />
          <ScrollToTop />
          <Routes>
            {/* Public routes (no login required) */}
            <Route path="/login"    element={<Login />}    />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Home />} />
            <Route path="/about"      element={<><div style={{ padding: "2rem" }}><About /></div></>} />
            <Route path="/privacy"    element={<><div style={{ padding: "2rem" }}><Privacy /></div></>} />
            <Route path="/syllabus"   element={<div style={{ padding: "2rem" }}><Syllabus /></div>} />
            <Route path="/notes"      element={<div style={{ padding: "2rem" }}><Notes /></div>} />
            <Route path="/pyqs"       element={<div style={{ padding: "2rem" }}><PYQs /></div>} />
            <Route path="/analytics"  element={<div style={{ padding: "2rem" }}><Analytics /></div>} />
            <Route path="/faq"        element={<div style={{ padding: "2rem" }}><Faq /></div>} />
            <Route path="/feedback"   element={<div style={{ padding: "2rem" }}><Feedback /></div>} />
            <Route path="/contact"    element={<div style={{ padding: "2rem" }}><Contact /></div>} />
            <Route path="/contribute" element={<div style={{ padding: "2rem" }}><Contribute /></div>} />

            {/* Protected routes (require login) */}
            <Route path="/tasks" element={
              <ProtectedRoute>
                <div style={{ padding: "2rem" }}><Todo /></div>
              </ProtectedRoute>
            } />
            <Route path="/mindmap" element={
              <ProtectedRoute>
                <div style={{ padding: "2rem" }}><MindMapEditor /></div>
              </ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute>
                <div style={{ padding: "2rem" }}><Profile /></div>
              </ProtectedRoute>
            } />
            <Route path="/feedback/submit" element={
              <ProtectedRoute>
                <div style={{ padding: "2rem" }}><SubmitFeedback /></div>
              </ProtectedRoute>
            } />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
};

// Hide Navbar on login/register pages
const NavbarWrapper = () => {
  const { pathname } = useLocation();
  if (pathname === "/login" || pathname === "/register") return null;
  return <Navbar />;
};

export default App;