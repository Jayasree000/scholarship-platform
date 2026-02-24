import React, { useState } from 'react';
import { Search, Filter, GraduationCap, Calendar, DollarSign, ChevronRight, Bookmark } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import './SearchScholarships.css';

const SearchScholarships = () => {
    const { scholarships, applications, savedScholarships, userProfile, toggleSavedScholarship } = useAppContext();
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [sortBy, setSortBy] = useState('deadline-asc');
    const [showMatchedOnly, setShowMatchedOnly] = useState(false);

    const categories = ['All', ...new Set(scholarships.map(s => s.category))];

    const calculateMatchScore = (scholarship) => {
        if (!userProfile) return 0;
        let score = 0;
        const weights = { major: 40, gpa: 30, tags: 20, documents: 10 };

        // Major match (case insensitive, partial)
        if (scholarship.category.toLowerCase().includes(userProfile.major.toLowerCase().split(' ')[0]) ||
            scholarship.eligibility.toLowerCase().includes(userProfile.major.toLowerCase().split(' ')[0])) {
            score += weights.major;
        }

        // GPA match
        const requiredGpaMatch = scholarship.eligibility.match(/GPA\s*([\d.]+)/i);
        if (requiredGpaMatch) {
            const requiredGpa = parseFloat(requiredGpaMatch[1]);
            if (parseFloat(userProfile.gpa) >= requiredGpa) {
                score += weights.gpa;
            } else if (parseFloat(userProfile.gpa) >= requiredGpa - 0.2) {
                score += weights.gpa * 0.5; // Partial match
            }
        } else {
            score += weights.gpa; // If no GPA listed, assume match
        }

        // Tags match
        const userTags = [];
        if (userProfile.isFirstGen) userTags.push('First-Gen');
        if (userProfile.financialNeed !== 'Low') userTags.push('Need-based');

        const matchingTags = scholarship.tags.filter(tag => userTags.includes(tag));
        if (matchingTags.length > 0) {
            score += weights.tags;
        }

        // Document requirements match
        if (scholarship.requirements && userProfile.documents) {
            const docTypes = userProfile.documents.map(d => d.type);
            const matchingDocs = scholarship.requirements.filter(req => docTypes.includes(req));
            const docRatio = matchingDocs.length / scholarship.requirements.length;
            score += weights.documents * docRatio;
        } else {
            score += weights.documents;
        }

        return Math.round(score);
    };

    const filteredScholarships = scholarships.filter(scholarship => {
        const matchesSearch = scholarship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            scholarship.provider.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = categoryFilter === 'All' || scholarship.category === categoryFilter;

        let isMatch = true;
        if (showMatchedOnly && userProfile) {
            isMatch = calculateMatchScore(scholarship) >= 60;
        }

        return matchesSearch && matchesCategory && isMatch;
    }).map(s => ({
        ...s,
        matchScore: calculateMatchScore(s)
    })).sort((a, b) => {
        if (sortBy === 'match-desc') return b.matchScore - a.matchScore;
        if (sortBy === 'deadline-asc') {
            return new Date(a.deadline) - new Date(b.deadline);
        } else if (sortBy === 'amount-desc') {
            return parseAmount(b.amount) - parseAmount(a.amount);
        } else if (sortBy === 'amount-asc') {
            return parseAmount(a.amount) - parseAmount(b.amount);
        }
        return 0;
    });

    const getApplicationStatus = (scholarshipId) => {
        return applications.find(app => app.scholarshipId === scholarshipId)?.status;
    };

    return (
        <div className="search-page container main-content">
            <header className="page-header">
                <h1>Discover Opportunities</h1>
                <p>Find and apply for scholarships that match your profile and goals.</p>
            </header>

            <section className="search-controls glass-panel">
                <div className="search-input-wrapper">
                    <Search className="search-icon" size={20} />
                    <input
                        type="text"
                        placeholder="Search by name or provider..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                </div>

                <div className="filter-wrapper">
                    <Filter className="filter-icon" size={20} />
                    <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        className="filter-select"
                    >
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="filter-select"
                        style={{ marginLeft: '10px' }}
                    >
                        <option value="match-desc">Match Score (Highest)</option>
                        <option value="deadline-asc">Deadline (Soonest)</option>
                        <option value="amount-desc">Amount (Highest)</option>
                        <option value="amount-asc">Amount (Lowest)</option>
                    </select>
                </div>
                <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input
                        type="checkbox"
                        id="matchToggle"
                        checked={showMatchedOnly}
                        onChange={(e) => setShowMatchedOnly(e.target.checked)}
                        style={{ width: '16px', height: '16px', accentColor: 'var(--pk-primary)', cursor: 'pointer' }}
                    />
                    <label htmlFor="matchToggle" style={{ cursor: 'pointer', fontWeight: '500', color: 'var(--pk-primary)' }}>
                        Show "Matched for You" Only
                    </label>
                </div>
            </section>

            <section className="results-section">
                <div className="results-header">
                    <h2>Available Scholarships</h2>
                    <span className="results-count">{filteredScholarships.length} found</span>
                </div>

                <div className="scholarships-grid grid-cols-2">
                    {filteredScholarships.map(scholarship => {
                        const status = getApplicationStatus(scholarship.id);

                        return (
                            <div key={scholarship.id} className="scholarship-card glass-panel">
                                <div className="card-header">
                                    <div className="card-title-group">
                                        <div className="icon-wrapper">
                                            <GraduationCap size={20} color="var(--pk-primary)" />
                                        </div>
                                        <div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <h3>{scholarship.title}</h3>
                                                {userProfile && (
                                                    <span className={`match-badge ${scholarship.matchScore >= 80 ? 'high' : scholarship.matchScore >= 50 ? 'med' : 'low'}`}>
                                                        {scholarship.matchScore}% Match
                                                    </span>
                                                )}
                                            </div>
                                            <span className="provider">{scholarship.provider}</span>
                                        </div>
                                    </div>
                                    {(() => {
                                        const daysLeft = Math.ceil((new Date(scholarship.deadline) - new Date()) / (1000 * 60 * 60 * 24));
                                        const isUrgent = daysLeft > 0 && daysLeft <= 14;

                                        return (
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                {isUrgent && (
                                                    <span className="urgent-indicator">
                                                        <Calendar size={12} />
                                                        Expiring Soon
                                                    </span>
                                                )}
                                                <button
                                                    className="text-btn"
                                                    style={{ padding: '4px' }}
                                                    onClick={() => toggleSavedScholarship(scholarship.id)}
                                                    title={savedScholarships.includes(scholarship.id) ? "Unsave" : "Save"}
                                                >
                                                    <Bookmark
                                                        size={20}
                                                        fill={savedScholarships.includes(scholarship.id) ? "var(--pk-primary)" : "none"}
                                                        color="var(--pk-primary)"
                                                    />
                                                </button>
                                                {status && (
                                                    <span className={`badge badge-${['awarded', 'accepted'].includes(status) ? 'success' : status === 'rejected' ? 'danger' : 'warning'}`}>
                                                        {status === 'pending' ? 'Applied' : status.replace('_', ' ')}
                                                    </span>
                                                )}
                                            </div>
                                        );
                                    })()}
                                </div>

                                <p className="description">{scholarship.description}</p>

                                <div className="card-meta">
                                    <div className="meta-item">
                                        <DollarSign size={16} />
                                        <span>{scholarship.amount}</span>
                                    </div>
                                    <div className="meta-item">
                                        <Calendar size={16} />
                                        <span>Deadline: {new Date(scholarship.deadline).toLocaleDateString()}</span>
                                    </div>
                                </div>

                                <div className="card-tags">
                                    {scholarship.tags.map(tag => (
                                        <span key={tag} className="tag">{tag}</span>
                                    ))}
                                </div>

                                <div className="card-footer">
                                    <button
                                        className="btn btn-primary"
                                        disabled={status}
                                        onClick={() => navigate(`/student/apply/${scholarship.id}`)}
                                    >
                                        {status ? 'Application Submitted' : 'Apply Now'}
                                        {!status && <ChevronRight size={18} />}
                                    </button>
                                </div>
                            </div>
                        );
                    })}

                    {filteredScholarships.length === 0 && (
                        <div className="no-results glass-panel">
                            <Search size={48} color="var(--pk-text-tertiary)" />
                            <h3>No scholarships found</h3>
                            <p>Try adjusting your search or filter criteria.</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default SearchScholarships;
