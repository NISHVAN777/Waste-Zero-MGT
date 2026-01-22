import React from 'react';
import { ArrowRight, Recycle, Truck, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-content">
                    <div className="hero-text">
                        <h1>Smart Pickup & <span className="highlight">Zero Waste</span> Solution</h1>
                        <p>Join the revolution in waste management. Schedule pickups, track recycling, and earn rewards for a cleaner planet.</p>
                        <div className="hero-actions">
                            <Link to="/auth" className="btn btn-primary">Get Started <ArrowRight size={18} style={{ marginLeft: 8 }} /></Link>
                            <Link to="/features" className="btn btn-outline">Learn More</Link>
                        </div>

                        <div className="hero-stats">
                            <div className="stat-item">
                                <span className="stat-number">10k+</span>
                                <span className="stat-label">Pickups</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">5k+</span>
                                <span className="stat-label">Users</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">50T</span>
                                <span className="stat-label">Recycled</span>
                            </div>
                        </div>
                    </div>
                    <div className="hero-image">
                        {/* Placeholder for a nice illustration */}
                        <div className="illustration-placeholder">
                            <div className="circle-bg"></div>
                            <Recycle size={120} color="white" className="floating-icon" />
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="how-it-works">
                <div className="container">
                    <div className="section-header">
                        <h2>How it works</h2>
                        <p>Recycling made easy in 3 simple steps</p>
                    </div>
                    <div className="steps-grid">
                        <div className="step-card">
                            <div className="step-icon"><Truck /></div>
                            <h3>Schedule Pickup</h3>
                            <p>Choose a convenient time for us to collect your recyclable waste.</p>
                            <span className="step-number">01</span>
                        </div>
                        <div className="step-card">
                            <div className="step-icon"><Recycle /></div>
                            <h3>We Recycle</h3>
                            <p>Your waste is sorted and sent to certified recycling partners.</p>
                            <span className="step-number">02</span>
                        </div>
                        <div className="step-card">
                            <div className="step-icon"><Award /></div>
                            <h3>Earn Rewards</h3>
                            <p>Get points for every pickup and redeem them for eco-friendly products.</p>
                            <span className="step-number">03</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features CTA */}
            <section className="cta-section">
                <div className="container">
                    <h2>Ready to make a difference?</h2>
                    <p>Start your journey towards a zero-waste lifestyle today.</p>
                    <Link to="/auth" className="btn btn-light">Join Now</Link>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
