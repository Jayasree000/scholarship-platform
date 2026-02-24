import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Save, User, GraduationCap, Briefcase, FileText, Trash2, Upload } from 'lucide-react';
import './StudentProfile.css';

const StudentProfile = () => {
    const { userProfile, updateUserProfile, addDocumentToVault, removeDocumentFromVault } = useAppContext();
    const [formData, setFormData] = useState(userProfile);
    const [savedAlert, setSavedAlert] = useState(false);
    const [newDocType, setNewDocType] = useState('Transcript');

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const { documents, ...rest } = formData;
        updateUserProfile(rest);
        setSavedAlert(true);
        setTimeout(() => setSavedAlert(false), 3000);
    };

    const handleUploadSim = () => {
        const types = ['Transcript', 'Resume', 'Letter of Recommendation', 'Portfolio', 'Volunteer Log'];
        const randomType = newDocType;
        addDocumentToVault({
            name: `My_${randomType}_${new Date().getFullYear()}.pdf`,
            type: randomType
        });
    };

    return (
        <div className="container main-content profile-page">
            <header className="profile-header">
                <h1>My Profile</h1>
                <p>Keep your details up to date to get the best scholarship matches.</p>
            </header>

            <form onSubmit={handleSubmit} className="profile-section glass-panel">
                <h2>Personal & Academic Details</h2>

                <div className="profile-form-grid">
                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="form-input"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Intended/Current Major</label>
                        <input
                            type="text"
                            name="major"
                            value={formData.major}
                            onChange={handleChange}
                            className="form-input"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">GPA (4.0 Scale)</label>
                        <input
                            type="number"
                            name="gpa"
                            step="0.01"
                            min="0"
                            max="4"
                            value={formData.gpa}
                            onChange={handleChange}
                            className="form-input"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Financial Need Classification</label>
                        <select
                            name="financialNeed"
                            value={formData.financialNeed}
                            onChange={handleChange}
                            className="form-input"
                        >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                    </div>

                    <div className="form-group checkbox-group" style={{ gridColumn: '1 / -1' }}>
                        <input
                            type="checkbox"
                            name="isFirstGen"
                            id="isFirstGen"
                            checked={formData.isFirstGen}
                            onChange={handleChange}
                            className="form-checkbox"
                        />
                        <label htmlFor="isFirstGen" className="form-label" style={{ cursor: 'pointer', margin: 0 }}>
                            I am a first-generation college student
                        </label>
                    </div>
                </div>

                <div className="profile-actions">
                    {savedAlert && (
                        <span style={{ color: 'var(--pk-success)', marginRight: '1rem', alignSelf: 'center', fontWeight: '500' }}>
                            Profile saved successfully!
                        </span>
                    )}
                    <button type="submit" className="btn btn-primary">
                        <Save size={18} />
                        Save Profile
                    </button>
                </div>
            </form>

            <section className="profile-section glass-panel mt-8">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--pk-border)', paddingBottom: '1rem' }}>
                    <h2 style={{ margin: 0, border: 'none', padding: 0 }}>Document Vault</h2>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <select
                            className="form-input"
                            style={{ padding: '0.5rem', minWidth: '150px' }}
                            value={newDocType}
                            onChange={(e) => setNewDocType(e.target.value)}
                        >
                            <option value="Transcript">Transcript</option>
                            <option value="Resume">Resume</option>
                            <option value="Letter of Recommendation">Letter of Rec</option>
                            <option value="Portfolio">Portfolio</option>
                            <option value="Volunteer Log">Volunteer Log</option>
                        </select>
                        <button className="btn btn-secondary btn-sm" onClick={handleUploadSim}>
                            <Upload size={16} /> Upload Mock Document
                        </button>
                    </div>
                </div>

                <div className="documents-grid">
                    {userProfile.documents && userProfile.documents.length > 0 ? (
                        userProfile.documents.map(doc => (
                            <div key={doc.id} className="document-card">
                                <div className="doc-icon">
                                    <FileText size={20} />
                                </div>
                                <div className="doc-info">
                                    <span className="doc-name">{doc.name}</span>
                                    <span className="doc-meta">{doc.type} • Added {new Date(doc.dateAdded).toLocaleDateString()}</span>
                                </div>
                                <button
                                    className="text-btn danger-text"
                                    onClick={() => removeDocumentFromVault(doc.id)}
                                    title="Delete Document"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))
                    ) : (
                        <div className="empty-docs">
                            <FileText size={40} style={{ opacity: 0.3, marginBottom: '0.5rem' }} />
                            <p>No documents uploaded yet.</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default StudentProfile;
