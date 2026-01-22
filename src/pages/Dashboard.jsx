import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Package, Plus, Check } from 'lucide-react';
import './Dashboard.css';

const Dashboard = ({ user }) => {
    // Determine Role and Name from props (Source of Truth is App.jsx)
    const userRole = user.role;
    const userName = user.name;

    const [showScheduleForm, setShowScheduleForm] = useState(false);
    const [pickups, setPickups] = useState([]);

    // New State for Waste Type Selection (Single Select for simplicity, could be multi)
    const [selectedWasteTypes, setSelectedWasteTypes] = useState(['Plastic']); // Array for multi-select

    const wasteTypes = [
        { id: 'Plastic', label: 'Plastic', color: '#E3F2FD', textColor: '#1565C0' },
        { id: 'Paper', label: 'Paper', color: '#FFF3E0', textColor: '#E65100' },
        { id: 'Metal', label: 'Metal', color: '#ECEFF1', textColor: '#37474F' },
        { id: 'E-Waste', label: 'E-Waste', color: '#F3E5F5', textColor: '#7B1FA2' },
        { id: 'Glass', label: 'Glass', color: '#E0F2F1', textColor: '#00695C' },
        { id: 'Organic', label: 'Organic', color: '#F9FBE7', textColor: '#827717' },
    ];

    // Pickups still need to come from Storage as that's our "Database"
    useEffect(() => {
        const storedPickups = JSON.parse(localStorage.getItem('wasteZero_pickups') || '[]');
        if (storedPickups.length === 0) {
            const seedData = [
                { id: 1, user: 'Alex', type: 'Plastic, Paper', date: '2024-10-24', status: 'Completed', location: '123 Green St' },
                { id: 2, user: 'Sam', type: 'E-Waste', date: '2025-01-08', status: 'Pending', location: '456 Eco Ave' }
            ];
            setPickups(seedData);
            localStorage.setItem('wasteZero_pickups', JSON.stringify(seedData));
        } else {
            setPickups(storedPickups);
        }
    }, [userRole]);

    const toggleWasteSelection = (id) => {
        if (selectedWasteTypes.includes(id)) {
            // Remove if already selected (but keep at least one if preferred, or allow empty)
            setSelectedWasteTypes(selectedWasteTypes.filter(type => type !== id));
        } else {
            // Add if not selected
            setSelectedWasteTypes([...selectedWasteTypes, id]);
        }
    };

    const handleSchedulePickup = (e) => {
        e.preventDefault();
        if (selectedWasteTypes.length === 0) {
            alert("Please select at least one waste type.");
            return;
        }

        const newPickup = {
            id: Date.now(),
            user: userName,
            type: selectedWasteTypes.join(', '), // Store as string for display
            date: new Date().toISOString().split('T')[0],
            status: 'Pending',
            location: 'My Saved Address'
        };
        const updatedPickups = [newPickup, ...pickups];
        setPickups(updatedPickups);
        localStorage.setItem('wasteZero_pickups', JSON.stringify(updatedPickups));
        setShowScheduleForm(false);
        // Reset selection for next time
        setSelectedWasteTypes(['Plastic']);
        alert('Pickup Scheduled Successfully!');
    };

    const handleMarkCompleted = (id) => {
        const updatedPickups = pickups.map(p =>
            p.id === id ? { ...p, status: 'Completed' } : p
        );
        setPickups(updatedPickups);
        localStorage.setItem('wasteZero_pickups', JSON.stringify(updatedPickups));
    };

    // Filter Pickups based on Role
    const displayedPickups = userRole === 'Collector'
        ? pickups // Collectors see EVERYTHING
        : pickups.filter(p => p.user === userName); // Users see only THEIR requests

    const pendingCount = displayedPickups.filter(p => p.status === 'Pending').length;
    const completedCount = displayedPickups.filter(p => p.status === 'Completed').length;

    return (
        <div className="dashboard-page">
            <div className="container">
                <header className="dashboard-header">
                    <div>
                        <div className={`role-badge ${userRole === 'Collector' ? 'badge-collector' : 'badge-user'}`}>
                            {userRole} Account
                        </div>
                        <h1>Hello, {userName}! 👋</h1>
                        <p>{userRole === 'Collector' ? 'Ready to collect some waste?' : 'Ready to make the planet cleaner today?'}</p>
                    </div>

                    {userRole === 'User' && (
                        <button className="btn btn-primary" onClick={() => setShowScheduleForm(!showScheduleForm)}>
                            <Plus size={18} style={{ marginRight: 8 }} />
                            New Pickup
                        </button>
                    )}
                </header>

                {showScheduleForm && userRole === 'User' && (
                    <div className="schedule-form-container animated">
                        <div className="card">
                            <h3>Schedule a Pickup</h3>
                            <form className="pickup-form" onSubmit={handleSchedulePickup}>
                                <div className="form-group">
                                    <label>Pickup Date</label>
                                    <div className="input-wrapper">
                                        <Calendar size={18} />
                                        <input type="date" required />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Select Waste Type(s)</label>
                                    <div className="waste-grid-selection">
                                        {wasteTypes.map((type) => {
                                            const isSelected = selectedWasteTypes.includes(type.id);
                                            return (
                                                <div
                                                    key={type.id}
                                                    className={`waste-type-card ${isSelected ? 'active' : ''}`}
                                                    style={{
                                                        backgroundColor: isSelected ? type.color : 'var(--bg-color)',
                                                        borderColor: isSelected ? type.textColor : 'transparent',
                                                        color: isSelected ? type.textColor : 'inherit'
                                                    }}
                                                    onClick={() => toggleWasteSelection(type.id)}
                                                >
                                                    {type.label}
                                                    {isSelected && <Check size={16} className="check-icon" />}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                                <div className="form-actions">
                                    <button type="button" className="btn btn-outline" onClick={() => setShowScheduleForm(false)}>Cancel</button>
                                    <button type="submit" className="btn btn-primary">Confirm Pickup</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                <div className="dashboard-grid">
                    <div className="stat-card card">
                        <div className="stat-icon t-green"><Package /></div>
                        <div className="stat-info">
                            <span className="value">{displayedPickups.length}</span>
                            <span className="label">Total Requests</span>
                        </div>
                    </div>
                    <div className="stat-card card">
                        <div className="stat-icon t-blue"><Calendar /></div>
                        <div className="stat-info">
                            <span className="value">{pendingCount}</span>
                            <span className="label">Pending</span>
                        </div>
                    </div>
                    <div className="stat-card card">
                        <div className="stat-icon t-orange"><Check /></div>
                        <div className="stat-info">
                            <span className="value">{completedCount}</span>
                            <span className="label">Completed</span>
                        </div>
                    </div>
                </div>

                <section className="recent-activity">
                    <h3>{userRole === 'Collector' ? 'Pickup Requests Queue' : 'Your History'}</h3>
                    <div className="activity-list">
                        {displayedPickups.length === 0 ? (
                            <p className="empty-state">No records found.</p>
                        ) : (
                            displayedPickups.map(pickup => (
                                <div key={pickup.id} className="activity-item card">
                                    <div className={`activity-icon ${pickup.status === 'Completed' ? 'completed' : 'pending'}`}>
                                        {pickup.status === 'Completed' ? <Check size={20} /> : <Clock size={20} />}
                                    </div>
                                    <div className="activity-details">
                                        <h4>{pickup.type} <span className="user-tag">• {pickup.user}</span></h4>
                                        <p>{pickup.date} • {pickup.location}</p>
                                    </div>

                                    <div className="activity-action">
                                        {pickup.status === 'Pending' ? (
                                            userRole === 'Collector' ? (
                                                <button className="btn btn-sm btn-primary" onClick={() => handleMarkCompleted(pickup.id)}>
                                                    Mark Done
                                                </button>
                                            ) : (
                                                <span className="status-badge pending">Pending</span>
                                            )
                                        ) : (
                                            <span className="status-badge completed">Verified</span>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Dashboard;
