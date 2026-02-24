import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { FileText, Calendar, DollarSign, Clock, CheckCircle2, XCircle, ChevronRight, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './StudentDashboard.css';

const StudentDashboard = () => {
    const { applications, scholarships } = useAppContext();
    const navigate = useNavigate();

    // Mocking logged in as 'user-1'
    const studentApps = applications.filter(app => app.studentId === 'user-1');

    const getStatusInfo = (status) => {
        switch (status) {
            case 'awarded': return { icon: <CheckCircle2 size={16} />, color: 'success', label: 'Awarded' };
            case 'shortlisted': return { icon: <Calendar size={16} />, color: 'info', label: 'Shortlisted' };
            case 'under_review': return { icon: <Clock size={16} />, color: 'warning', label: 'Under Review' };
            case 'rejected': return { icon: <XCircle size={16} />, color: 'danger', label: 'Rejected' };
            default: return { icon: <Clock size={16} />, color: 'pending', label: 'Pending' };
        }
    };

    const awardedApps = studentApps.filter(a => a.status === 'awarded');
    const totalAidSecured = awardedApps.reduce((sum, app) => sum + (app.awardedAmount || 0), 0);

    return (
        <div className="container main-content dashboard-page animate-in">
            <header className="dashboard-header-premium">
                <div className="header-content">
                    <h1 className="display-text">Welcome back, Alex</h1>
                    <p className="subtitle-text">You have {studentApps.length} active applications under track.</p>
                </div>
                <button className="btn btn-primary btn-lg shadow-glow" onClick={() => navigate('/student/search')}>
                    Find Scholarships <ChevronRight size={18} />
                </button>
            </header>

            <section className="stats-grid-premium grid-cols-4">
                <div className="stat-card-luxury glass-panel">
                    <div className="stat-icon-wrapper info"><FileText size={20} /></div>
                    <div className="stat-content">
                        <span className="stat-label">Total Applied</span>
                        <span className="stat-value">{studentApps.length}</span>
                    </div>
                </div>

                <div className="stat-card-luxury glass-panel">
                    <div className="stat-icon-wrapper warning"><Clock size={20} /></div>
                    <div className="stat-content">
                        <span className="stat-label">In Progress</span>
                        <span className="stat-value">{studentApps.filter(a => ['pending', 'under_review'].includes(a.status)).length}</span>
                    </div>
                </div>

                <div className="stat-card-luxury glass-panel">
                    <div className="stat-icon-wrapper success"><CheckCircle2 size={20} /></div>
                    <div className="stat-content">
                        <span className="stat-label">Approved</span>
                        <span className="stat-value">{awardedApps.length}</span>
                    </div>
                </div>

                <div className="stat-card-luxury glass-panel highlight-card">
                    <div className="stat-icon-wrapper accent"><DollarSign size={20} /></div>
                    <div className="stat-content">
                        <span className="stat-label">Aid Secured</span>
                        <span className="stat-value">${totalAidSecured.toLocaleString()}</span>
                    </div>
                </div>
            </section>

            <section className="application-history-premium">
                <div className="section-header">
                    <h2>Live Track</h2>
                    <div className="header-line"></div>
                </div>

                {studentApps.length === 0 ? (
                    <div className="empty-state-card glass-panel">
                        <div className="empty-icon-ring"><FileText size={40} /></div>
                        <h3>Ready to start your journey?</h3>
                        <p>Discover thousands of scholarships tailored just for you.</p>
                        <button className="btn btn-secondary mt-4" onClick={() => navigate('/student/search')}>Browse Now</button>
                    </div>
                ) : (
                    <div className="apps-river">
                        {studentApps.map(app => {
                            const scholarship = scholarships.find(s => s.id === app.scholarshipId);
                            const statusInfo = getStatusInfo(app.status);

                            return (
                                <div key={app.id} className="app-strip glass-panel">
                                    <div className="app-strip-main">
                                        <div className="app-info">
                                            <h3>{app.scholarshipTitle}</h3>
                                            <span className="provider-text">{scholarship?.provider}</span>
                                        </div>

                                        <div className="app-progress-flow">
                                            <div className="progress-meta">
                                                <span className={`status-pill ${statusInfo.color}`}>
                                                    {statusInfo.icon} {statusInfo.label}
                                                </span>
                                                <span className="progress-percent">{app.progress}% Complete</span>
                                            </div>
                                            <div className="progress-bar-container">
                                                <div
                                                    className={`progress-bar-fill ${statusInfo.color}`}
                                                    style={{ width: `${app.progress}%` }}
                                                ></div>
                                            </div>
                                        </div>

                                        <div className="app-actions">
                                            <button className="btn btn-secondary btn-sm">Details</button>
                                            <ChevronRight size={20} className="action-arrow" />
                                        </div>
                                    </div>

                                    {app.adminFeedback && (
                                        <div className="app-feedback-bar">
                                            <AlertCircle size={14} />
                                            <span><strong>Admin Note:</strong> {app.adminFeedback}</span>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>
        </div>
    );
};

export default StudentDashboard;
