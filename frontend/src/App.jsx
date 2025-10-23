import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import RegistrationForm from "./components/RegistrationForm";
import LoginForm from "./components/LoginForm";
import TurfBooking from "./components/TurfBooking";
import UserProfile from "./components/UserProfile";
import UserAnalytics from "./components/UserAnalytics";
import AdminAnalytics from "./components/AdminAnalytics";
import AdminDashboard from "./components/AdminDashboard";
import Settings from "./components/Settings";

// Global Styles
import "./styles/main.css";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/register" element={<RegistrationForm />} />
                <Route path="/login" element={<LoginForm />} />
                <Route path="/booking" element={<TurfBooking />} />
                <Route path="/profile" element={<UserProfile />} />
                <Route path="/user-analytics" element={<UserAnalytics />} />
                <Route path="/admin-analytics" element={<AdminAnalytics />} />
                <Route path="/admin-dashboard" element={<AdminDashboard />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="*" element={<LoginForm />} />
            </Routes>
        </Router>
    );
}

export default App;
