import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { FileText, User, DollarSign, Send, ArrowLeft, CheckCircle2 } from 'lucide-react';
import './ApplicationForm.css';

const ApplicationForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { scholarships, applications, applyForScholarship, userProfile } = useAppContext();

    const scholarship = scholarships.find(s => s.id === id);
    const existingApplication = applications.find(app => app.scholarshipId === id && app.studentId === 'user-1');

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const [formData, setFormData] = useState({
        gpa: userProfile?.gpa || '',
        major: userProfile?.major || '',
        financialNeed: userProfile?.financialNeed || 'Medium',
        essayText: ''
    });

    if (!scholarship) {
        return <div className="container main-content">Scholarship not found.</div>;
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate network delay for better UX
        setTimeout(() => {
            applyForScholarship({
                scholarshipId: scholarship.id,
                scholarshipTitle: scholarship.title,
                ...formData
            });
            setIsSubmitting(false);
            setIsSuccess(true);
        }, 1500);
    };

    if (isSuccess) {
        return (
            <div className="container main-content success-view">
                <div className="glass-panel success-card">
                    <div className="success-icon-wrapper">
                        <CheckCircle2 size={64} className="success-icon" />
                    </div>
                    <h2>Application Submitted!</h2>
                    <p>You have successfully applied for the <strong>{scholarship.title}</strong>.</p>
                    <p className="text-secondary">Your application is now under review. You can track its status in your dashboard.</p>

                    <div className="success-actions">
                        <button className="btn btn-secondary" onClick={() => navigate('/student/search')}>
                            Find More Scholarships
                        </button>
                        <button className="btn btn-primary" onClick={() => navigate('/student/dashboard')}>
                            Go to Dashboard
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container main-content application-page">
            <button className="btn btn-secondary back-btn" onClick={() => navigate(-1)}>
                <ArrowLeft size={18} />
                Back to Search
            </button>

            <div className="application-layout">
                <div className="form-column glass-panel">
                    <div className="form-header">
                        <h2>Complete Your Application</h2>
                        <p>Please fill out all required fields to apply.</p>
                    </div>

                    {existingApplication ? (
                        <div className="existing-app-alert" style={{ background: 'rgba(245, 158, 11, 0.1)', border: '1px solid var(--pk-warning)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem' }}>
                            <h3 style={{ color: 'var(--pk-warning)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                <CheckCircle2 size={20} /> Already Applied
                            </h3>
                            <p>You have already submitted an application for this scholarship. Its current status is: <strong>{existingApplication.status}</strong>.</p>
                            <button className="btn btn-secondary mt-4" onClick={() => navigate('/student/dashboard')}>
                                View in Dashboard
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="application-form">
                            <div className="form-section">
                                <h3><User size={18} /> Academic Details</h3>
                                <div className="grid-cols-2">
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="major">Major / Program of Study</label>
                                        <input
                                            type="text"
                                            id="major"
                                            name="major"
                                            className="form-input"
                                            value={formData.major}
                                            onChange={handleChange}
                                            required
                                            placeholder="e.g. Computer Science"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="gpa">Current GPA</label>
                                        <input
                                            type="number"
                                            id="gpa"
                                            name="gpa"
                                            step="0.01"
                                            min="0"
                                            max="4.0"
                                            className="form-input"
                                            value={formData.gpa}
                                            onChange={handleChange}
                                            required
                                            placeholder="e.g. 3.8"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="form-section">
                                <h3><DollarSign size={18} /> Financial Information</h3>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="financialNeed">Estimated Financial Need</label>
                                    <select
                                        id="financialNeed"
                                        name="financialNeed"
                                        className="form-input"
                                        value={formData.financialNeed}
                                        onChange={handleChange}
                                    >
                                        <option value="Low">Low (Supplemental support)</option>
                                        <option value="Medium">Medium (Partial tuition support)</option>
                                        <option value="High">High (Full tuition / living support)</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-section">
                                <h3><FileText size={18} /> Personal Essay</h3>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="essayText">Why are you a good candidate for this scholarship?</label>
                                    <textarea
                                        id="essayText"
                                        name="essayText"
                                        className="form-input textarea"
                                        rows="6"
                                        value={formData.essayText}
                                        onChange={handleChange}
                                        required
                                        placeholder="Write your essay here... (Minimum 200 words recommended)"
                                    ></textarea>
                                </div>
                            </div>

                            <div className="form-actions">
                                <button
                                    type="submit"
                                    className="btn btn-primary submit-btn"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <span className="loading-spinner"></span>
                                    ) : (
                                        <>
                                            <Send size={18} />
                                            Submit Application
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    )}
                </div>

                <div className="info-column">
                    <div className="scholarship-summary glass-panel">
                        <h3>Applying For</h3>
                        <h4>{scholarship.title}</h4>
                        <span className="provider">{scholarship.provider}</span>

                        <div className="summary-details">
                            <div className="summary-item">
                                <span className="label">Amount</span>
                                <span className="value success-text">{scholarship.amount}</span>
                            </div>
                            <div className="summary-item">
                                <span className="label">Deadline</span>
                                <span className="value text-warning">{new Date(scholarship.deadline).toLocaleDateString()}</span>
                            </div>
                            <div className="summary-item">
                                <span className="label">Category</span>
                                <span className="value">{scholarship.category}</span>
                            </div>
                        </div>

                        <div className="eligibility-box">
                            <h5>Eligibility Requirements</h5>
                            <p>{scholarship.eligibility}</p>
                        </div>

                        {scholarship.requirements && (
                            <div className="requirements-box" style={{ marginTop: '1.5rem', background: 'rgba(79, 70, 229, 0.05)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(79, 70, 229, 0.1)' }}>
                                <h5 style={{ margin: '0 0 0.75rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <FileText size={16} color="var(--pk-primary)" /> Required Documents
                                </h5>
                                <div className="req-list" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    {scholarship.requirements.map(req => {
                                        const hasDoc = userProfile?.documents?.some(d => d.type === req);
                                        return (
                                            <div key={req} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem' }}>
                                                <span style={{ color: hasDoc ? 'var(--pk-text-primary)' : 'var(--pk-text-secondary)' }}>
                                                    {req}
                                                </span>
                                                <span style={{
                                                    color: hasDoc ? 'var(--pk-success)' : 'var(--pk-danger)',
                                                    fontWeight: '600',
                                                    fontSize: '0.75rem',
                                                    background: hasDoc ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                                    padding: '2px 6px',
                                                    borderRadius: '4px'
                                                }}>
                                                    {hasDoc ? 'Ready' : 'Missing'}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                                {!scholarship.requirements.every(req => userProfile?.documents?.some(d => d.type === req)) && (
                                    <p style={{ fontSize: '0.75rem', color: 'var(--pk-danger)', marginTop: '1rem', fontStyle: 'italic' }}>
                                        Note: Some documents are missing from your Vault. You can still apply, but ensure your profile is updated soon.
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ApplicationForm;
