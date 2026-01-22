import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-section">
                    <h3>WasteZero</h3>
                    <p>Making the world cleaner, one pickup at a time.</p>
                </div>
                <div className="footer-section">
                    <h4>Platform</h4>
                    <ul>
                        <li><a href="#">How it works</a></li>
                        <li><a href="#">Pricing</a></li>
                        <li><a href="#">Recycling Guide</a></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>Company</h4>
                    <ul>
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Careers</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2026 WasteZero Inc. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
