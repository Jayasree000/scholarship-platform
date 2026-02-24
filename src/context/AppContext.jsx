import React, { createContext, useState, useContext, useEffect } from 'react';
import { initialScholarships, initialApplications } from '../data/mockData';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
    const [scholarships, setScholarships] = useState(initialScholarships);
    const [applications, setApplications] = useState(initialApplications);
    const [savedScholarships, setSavedScholarships] = useState([]);

    // Default mock user profile
    const [userProfile, setUserProfile] = useState({
        name: 'Alex Johnson',
        major: 'Computer Science',
        gpa: '3.6',
        isFirstGen: false,
        financialNeed: 'Medium',
        documents: [
            { id: 'doc1', name: 'Alex_Transcript_2025.pdf', type: 'Transcript', dateAdded: '2025-01-15' },
            { id: 'doc2', name: 'Alex_Resume.pdf', type: 'Resume', dateAdded: '2025-02-01' }
        ]
    });

    // Student Actions
    const toggleSavedScholarship = (id) => {
        setSavedScholarships(prev =>
            prev.includes(id) ? prev.filter(sId => sId !== id) : [...prev, id]
        );
    };

    const updateUserProfile = (newData) => {
        setUserProfile(prev => ({ ...prev, ...newData }));
    };

    const addDocumentToVault = (doc) => {
        const newDoc = {
            id: `doc-${Date.now()}`,
            dateAdded: new Date().toISOString().split('T')[0],
            ...doc
        };
        setUserProfile(prev => ({
            ...prev,
            documents: [...prev.documents, newDoc]
        }));
    };

    const removeDocumentFromVault = (docId) => {
        setUserProfile(prev => ({
            ...prev,
            documents: prev.documents.filter(d => d.id !== docId)
        }));
    };

    const applyForScholarship = (applicationData) => {
        const newApp = {
            id: `app-${Date.now()}`,
            studentId: 'user-1', // Mocking a logged-in student
            studentName: 'Alex Johnson',
            status: 'pending',
            appliedDate: new Date().toISOString().split('T')[0],
            ...applicationData
        };
        setApplications([...applications, newApp]);
    };

    // Admin Actions
    const updateApplicationStatus = (appId, newStatus, additionalData = {}) => {
        setApplications(applications.map(app =>
            app.id === appId ? { ...app, status: newStatus, ...additionalData } : app
        ));
    };

    const addScholarship = (scholarshipData) => {
        const newScholarship = {
            id: `${Date.now()}`,
            status: 'open',
            ...scholarshipData
        };
        setScholarships([...scholarships, newScholarship]);
    };

    const deleteScholarship = (id) => {
        setScholarships(scholarships.filter(s => s.id !== id));
    };

    return (
        <AppContext.Provider value={{
            scholarships,
            applications,
            savedScholarships,
            userProfile,
            toggleSavedScholarship,
            updateUserProfile,
            addDocumentToVault,
            removeDocumentFromVault,
            applyForScholarship,
            updateApplicationStatus,
            addScholarship,
            deleteScholarship
        }}>
            {children}
        </AppContext.Provider>
    );
};
