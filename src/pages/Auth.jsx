import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, Briefcase } from 'lucide-react';
import './Auth.css';

const Auth = ({ onLogin }) => {
    const [view, setView] = useState('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [role, setRole] = useState('User'); // 'User' or 'Collector'
    // navigate is handled by App.jsx redirection after login state change, but we can also use it for sub-view Nav

    const handleLoginSubmit = (e) => {
        e.preventDefault();
        // In a real app, verify credentials here.
        // For demo:
        // If logging in, we default to "User" role unless it's a known collector email, but for simplicity let's just assume "User" or check email.
        // Let's keep it simple: Login = User, Signup allows choice.
        const assumedRole = email.includes('collector') ? 'Collector' : 'User';
        const assumedName = email.split('@')[0] || 'User';

        onLogin(assumedRole, assumedName); // Update App state
    };

    const handleSignupSubmit = (e) => {
        e.preventDefault();
        const assumedName = email.split('@')[0] || 'User';
        onLogin(role, assumedName); // Update App state
    };

    const renderLogin = () => (
        <div className="auth-card animated">
            <h2>Welcome Back</h2>
            <p className="auth-subtitle">Login to manage your pickups</p>

            <form className="auth-form" onSubmit={handleLoginSubmit}>
                <div className="form-group">
                    <label>Email</label>
                    <div className="input-wrapper">
                        <Mail size={18} />
                        <input
                            type="email"
                            placeholder="alex@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <div className="input-wrapper">
                        <Lock size={18} />
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>

                <div className="form-actions">
                    <a href="#" className="forgot-link" onClick={() => setView('forgot-email')}>Forgot Password?</a>
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                    Login
                </button>
            </form>

            <div className="auth-footer">
                <p>Don't have an account? <a href="#" onClick={() => setView('signup')}>Sign Up</a></p>
            </div>
        </div>
    );

    const renderSignup = () => (
        <div className="auth-card animated">
            <h2>Create Account</h2>
            <p className="auth-subtitle">Join the zero waste movement</p>

            <form className="auth-form" onSubmit={handleSignupSubmit}>
                <div className="form-group">
                    <label>I am a...</label>
                    <div className="role-selector">
                        <div
                            className={`role-option ${role === 'User' ? 'active' : ''}`}
                            onClick={() => setRole('User')}
                        >
                            <User size={20} />
                            <span>User</span>
                        </div>
                        <div
                            className={`role-option ${role === 'Collector' ? 'active' : ''}`}
                            onClick={() => setRole('Collector')}
                        >
                            <Briefcase size={20} />
                            <span>Collector</span>
                        </div>
                    </div>
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="abc@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <div className="input-wrapper">
                        <Lock size={18} />
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                    Sign Up as {role}
                </button>
            </form>

            <div className="auth-footer">
                <p>Already have an account? <a href="#" onClick={() => setView('login')}>Login</a></p>
            </div>
        </div>
    );

    const renderForgotEmail = () => (
        <div className="auth-card green-theme animated">
            <div className="auth-header">
                <h2>FORGOT PASSWORD</h2>
                <p>Please enter your email to reset the password</p>
            </div>
            <div className="form-group">
                <label>Your Email</label>
                <input type="email" placeholder="abc@gmail.com" className="rounded-input" />
            </div>
            <button className="btn btn-dark btn-block" onClick={() => setView('forgot-code')}>Reset Password</button>
            <div className="back-link" onClick={() => setView('login')}>&lt; Back to Login</div>
        </div>
    );

    return (
        <div className="auth-page">
            <div className="auth-container">
                {view === 'login' && renderLogin()}
                {view === 'signup' && renderSignup()}
                {view === 'forgot-email' && renderForgotEmail()}
                {view === 'forgot-code' && renderForgotEmail()}
            </div>
        </div>
    );
};

export default Auth;
