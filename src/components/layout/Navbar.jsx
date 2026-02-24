import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { GraduationCap, LayoutDashboard, Search, Settings, User } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const location = useLocation();
    const isAdmin = location.pathname.startsWith('/admin');

    return (
        <nav className="navbar glass-panel">
            <div className="container navbar-content">
                <div className="navbar-brand">
                    <div className="logo-icon">
                        <GraduationCap size={24} color="var(--pk-primary)" />
                    </div>
                    <span className="logo-text">ScholarTracker</span>
                </div>

                <div className="navbar-links">
                    {isAdmin ? (
                        <>
                            <NavLink to="/admin/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                                <LayoutDashboard size={18} />
                                <span>Overview</span>
                            </NavLink>
                            <NavLink to="/admin/listings" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                                <Settings size={18} />
                                <span>Manage</span>
                            </NavLink>
                        </>
                    ) : (
                        <>
                            <NavLink to="/student/search" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                                <Search size={18} />
                                <span>Find Scholarships</span>
                            </NavLink>
                            <NavLink to="/student/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                                <LayoutDashboard size={18} />
                                <span>My Applications</span>
                            </NavLink>
                            <NavLink to="/student/profile" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                                <User size={18} />
                                <span>Profile</span>
                            </NavLink>
                        </>
                    )}
                </div>

                <div className="navbar-actions">
                    <NavLink to={isAdmin ? "/student/search" : "/admin/dashboard"} className="btn btn-secondary btn-sm">
                        Switch to {isAdmin ? 'Student' : 'Admin'}
                    </NavLink>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
