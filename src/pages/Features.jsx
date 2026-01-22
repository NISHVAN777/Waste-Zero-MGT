import React from 'react';
import { Truck, Award, BarChart3, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import './LandingPage.css'; // Reusing landing page styles for consistency

const Features = () => {
    return (
        <div className="landing-page">
            <section className="hero" style={{ minHeight: '40vh' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1>Our <span className="highlight">Features</span></h1>
                    <p style={{ margin: '0 auto' }}>Everything you need to manage recycling efficiently.</p>
                </div>
            </section>

            <section className="how-it-works">
                <div className="container">
                    <div className="steps-grid">
                        <div className="step-card">
                            <div className="step-icon"><Truck /></div>
                            <h3>Smart Scheduling</h3>
                            <p>Dynamic pickup slots that fit your schedule. We optimize routes to reduce carbon footprint.</p>
                        </div>
                        <div className="step-card">
                            <div className="step-icon"><Award /></div>
                            <h3>Reward Points</h3>
                            <p>Earn Green Points for every kg of waste recyclced. Redeem them for eco-friendly products.</p>
                        </div>
                        <div className="step-card">
                            <div className="step-icon"><BarChart3 /></div>
                            <h3>Impact Tracking</h3>
                            <p>Visual dashboard to track your contribution to the environment in real-time.</p>
                        </div>
                        <div className="step-card">
                            <div className="step-icon"><ShieldCheck /></div>
                            <h3>Verified Collectors</h3>
                            <p>All our collectors are background checked and trained for safe waste handling.</p>
                        </div>
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                        <Link to="/auth" className="btn btn-primary">Try It Out</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Features;
