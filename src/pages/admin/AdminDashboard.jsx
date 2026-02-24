import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Users, FileText, CheckCircle, XCircle, Search, Filter, Eye, X } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const { applications, scholarships, updateApplicationStatus, userProfile } = useAppContext();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedApp, setSelectedApp] = useState(null);
    const [adminFeedback, setAdminFeedback] = useState('');

    // Stats calculation
    const totalApps = applications.length;
    const pendingApps = applications.filter(a => ['pending', 'under_review'].includes(a.status)).length;
    const awardedApps = applications.filter(a => a.status === 'awarded');
    const totalAwardedAmount = awardedApps.reduce((sum, app) => sum + (app.awardedAmount || 0), 0);
    const shortlistedApps = applications.filter(a => a.status === 'shortlisted').length;
    const rejectedApps = applications.filter(a => a.status === 'rejected').length;

    const filteredApps = applications.filter(app => {
        const matchesSearch = app.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            app.scholarshipTitle.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleStatusChange = (appId, newStatus, additionalData = {}) => {
        updateApplicationStatus(appId, newStatus, { ...additionalData, adminFeedback });
        setAdminFeedback('');
    };

    return (
        <div className="container main-content admin-dashboard">
            <header className="admin-header">
                <h1>Overview</h1>
                <p>Manage and review all student applications across the platform.</p>
            </header>

            <section className="admin-stats grid-cols-2">
                <div className="stat-card glass-panel" style={{ '--card-color': 'var(--pk-info)' }}>
                    <div className="stat-icon info"><FileText size={24} /></div>
                    <div className="stat-details">
                        <span className="stat-value">{totalApps}</span>
                        <span className="stat-label">Total Applications</span>
                    </div>
                </div>

                <div className="stat-card glass-panel" style={{ '--card-color': 'var(--pk-warning)' }}>
                    <div className="stat-icon warning"><Users size={24} /></div>
                    <div className="stat-details">
                        <span className="stat-value">{pendingApps}</span>
                        <span className="stat-label">Pending Review</span>
                    </div>
                </div>

                <div className="stat-card glass-panel" style={{ '--card-color': 'var(--pk-info)' }}>
                    <div className="stat-icon info"><Search size={24} /></div>
                    <div className="stat-details">
                        <span className="stat-value">{shortlistedApps}</span>
                        <span className="stat-label">Shortlisted</span>
                    </div>
                </div>

                <div className="stat-card glass-panel" style={{ '--card-color': 'var(--pk-success)' }}>
                    <div className="stat-icon success"><CheckCircle size={24} /></div>
                    <div className="stat-details">
                        <span className="stat-value">${totalAwardedAmount.toLocaleString()}</span>
                        <span className="stat-label">Total Aid Awarded</span>
                    </div>
                </div>
            </section>

            <section className="applications-management glass-panel">
                <div className="management-header">
                    <h2>Application Review Queue</h2>

                    <div className="management-controls">
                        <div className="search-box">
                            <Search size={18} className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search applicant or scholarship..."
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                className="form-input search-input-sm"
                            />
                        </div>

                        <div className="filter-box">
                            <Filter size={18} className="filter-icon" />
                            <select
                                value={statusFilter}
                                onChange={e => setStatusFilter(e.target.value)}
                                className="form-input filter-select-sm"
                            >
                                <option value="all">All Statuses</option>
                                <option value="pending">Pending</option>
                                <option value="under_review">Under Review</option>
                                <option value="shortlisted">Shortlisted</option>
                                <option value="awarded">Awarded</option>
                                <option value="rejected">Rejected</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="table-wrapper">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Applicant Name</th>
                                <th>Scholarship</th>
                                <th>Applied Date</th>
                                <th>Financial Need</th>
                                <th>Status</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredApps.map(app => (
                                <tr key={app.id}>
                                    <td className="font-medium">{app.studentName}</td>
                                    <td>{app.scholarshipTitle}</td>
                                    <td className="text-secondary">{new Date(app.appliedDate).toLocaleDateString()}</td>
                                    <td>
                                        <span className={`need-badge need-${app.financialNeed?.toLowerCase() || 'medium'}`}>
                                            {app.financialNeed || 'Medium'}
                                        </span>
                                    </td>
                                    <td>
                                        <span className={`status-badge ${app.status}`}>
                                            {app.status.replace('_', ' ')}
                                        </span>
                                    </td>
                                    <td className="actions-cell">
                                        {app.status === 'pending' ? (
                                            <div className="action-buttons">
                                                <button
                                                    className="action-btn text-primary"
                                                    onClick={() => setSelectedApp(app)}
                                                    title="View Details"
                                                >
                                                    <Eye size={18} />
                                                </button>
                                                <button
                                                    className="action-btn accept"
                                                    onClick={() => handleStatusChange(app.id, 'accepted')}
                                                    title="Accept Application"
                                                >
                                                    <CheckCircle size={18} />
                                                </button>
                                                <button
                                                    className="action-btn reject"
                                                    onClick={() => handleStatusChange(app.id, 'rejected')}
                                                    title="Reject Application"
                                                >
                                                    <XCircle size={18} />
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                className="text-btn text-sm"
                                                onClick={() => handleStatusChange(app.id, 'pending')}
                                            >
                                                Reset Status
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}

                            {filteredApps.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="empty-table-state">
                                        No applications found matching your criteria.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {selectedApp && (
                <div className="modal-overlay" onClick={() => setSelectedApp(null)}>
                    <div className="modal-content glass-panel" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px', width: '90%' }}>
                        <div className="modal-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--pk-border)', paddingBottom: '1rem' }}>
                            <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Application Review</h2>
                            <button className="text-btn" onClick={() => setSelectedApp(null)}><X size={20} /></button>
                        </div>

                        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <h3 style={{ fontSize: '1rem', color: 'var(--pk-text-secondary)', marginBottom: '0.25rem' }}>Applicant</h3>
                                <p style={{ fontSize: '1.125rem', fontWeight: '500' }}>{selectedApp.studentName}</p>
                            </div>

                            <div>
                                <h3 style={{ fontSize: '1rem', color: 'var(--pk-text-secondary)', marginBottom: '0.25rem' }}>Scholarship</h3>
                                <p style={{ fontSize: '1.125rem' }}>{selectedApp.scholarshipTitle}</p>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: 'var(--pk-surface-2)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                                <div>
                                    <span style={{ fontSize: '0.875rem', color: 'var(--pk-text-secondary)' }}>Status</span>
                                    <div style={{ marginTop: '0.25rem' }}>
                                        <span className={`status-badge ${selectedApp.status}`}>{selectedApp.status}</span>
                                    </div>
                                </div>
                                <div>
                                    <span style={{ fontSize: '0.875rem', color: 'var(--pk-text-secondary)' }}>Financial Need</span>
                                    <p style={{ marginTop: '0.25rem', fontWeight: '500' }}>{selectedApp.financialNeed}</p>
                                </div>
                            </div>

                            <div style={{ marginTop: '1rem' }}>
                                <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>Admin Feedback (Visible to Student)</label>
                                <textarea
                                    className="form-input"
                                    style={{ width: '100%', minHeight: '80px', padding: '0.75rem', fontSize: '0.875rem' }}
                                    placeholder="Add notes for the student..."
                                    value={adminFeedback}
                                    onChange={(e) => setAdminFeedback(e.target.value)}
                                />
                            </div>

                            {selectedApp.essayText && (
                                <div style={{ marginTop: '1rem' }}>
                                    <h3 style={{ fontSize: '1rem', color: 'var(--pk-text-secondary)', marginBottom: '0.5rem' }}>Submission Essay</h3>
                                    <div style={{ background: 'var(--pk-surface-2)', padding: '1rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', lineHeight: '1.6' }}>
                                        {selectedApp.essayText}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="modal-footer" style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid var(--pk-border)', flexWrap: 'wrap' }}>
                            <button className="btn btn-secondary" onClick={() => setSelectedApp(null)}>Close</button>

                            <button
                                className="btn"
                                style={{ border: '1px solid var(--pk-danger)', color: 'var(--pk-danger)' }}
                                onClick={() => {
                                    handleStatusChange(selectedApp.id, 'rejected');
                                    setSelectedApp(null);
                                }}
                            >Reject</button>

                            {selectedApp.status === 'pending' && (
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => {
                                        handleStatusChange(selectedApp.id, 'under_review');
                                        setSelectedApp(null);
                                    }}
                                >Set Under Review</button>
                            )}

                            {['pending', 'under_review'].includes(selectedApp.status) && (
                                <button
                                    className="btn btn-outline"
                                    style={{ borderColor: 'var(--pk-info)', color: 'var(--pk-info)' }}
                                    onClick={() => {
                                        handleStatusChange(selectedApp.id, 'shortlisted');
                                        setSelectedApp(null);
                                    }}
                                >Shortlist</button>
                            )}

                            {['shortlisted', 'under_review'].includes(selectedApp.status) && (
                                <button
                                    className="btn btn-primary"
                                    onClick={() => {
                                        const scholarship = scholarships.find(s => s.id === selectedApp.scholarshipId);
                                        const amount = scholarship ? (scholarship.estimatedAward || 0) : 0;
                                        handleStatusChange(selectedApp.id, 'awarded', {
                                            awardedAmount: amount,
                                            disbursementDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
                                        });
                                        setSelectedApp(null);
                                    }}
                                >Award Scholarship</button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
