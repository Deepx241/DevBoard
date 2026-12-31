
import React, { useState } from "react";
import { Link, useHistory } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Register = () => {
    const { register } = useAuth();
    const history = useHistory();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const { name, email, password, confirmPassword } = formData;

        if (password.length < 8) {
            setError("Password must be at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            await register(name, email, password);

            history.replace("/dashboard");

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="min-vh-100 d-flex align-items-center justify-content-center py-5 px-3"
            style={{
                background: "#0f172a",
                color: "#f8fafc"
            }}
        >
            <div className="container" style={{ maxWidth: "460px" }}>
                <div className="text-center mb-4">
                    <Link
                        to="/login"
                        className="text-decoration-none text-white"
                    >
                        <h2 className="fw-bold">
                            <span className="text-primary">Dev</span>Board
                        </h2>
                    </Link>

                    <p className="text-secondary">
                        Organize your work. Build your progress.
                    </p>
                </div>

                <div
                    className="card border-0 shadow-lg"
                    style={{
                        background: "#1e293b",
                        borderRadius: "16px"
                    }}
                >
                    <div className="card-body p-4 p-md-5">
                        <h3 className="fw-bold text-white mb-2">
                            Create your account
                        </h3>

                        <p className="text-secondary mb-4">
                            Get started with your personal workspace.
                        </p>

                        {error && (
                            <div className="alert alert-danger" role="alert">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label text-light">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    className="form-control bg-dark text-white border-secondary"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    maxLength={100}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label text-light">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    className="form-control bg-dark text-white border-secondary"
                                    placeholder="you@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    maxLength={255}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label text-light">
                                    Password
                                </label>

                                <div className="input-group">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        className="form-control bg-dark text-white border-secondary"
                                        placeholder="Minimum 8 characters"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                    >
                                        {showPassword ? "Hide" : "Show"}
                                    </button>
                                </div>
                            </div>

                            <div className="mb-4">
                                <label className="form-label text-light">
                                    Confirm Password
                                </label>

                                <input
                                    type="password"
                                    name="confirmPassword"
                                    className="form-control bg-dark text-white border-secondary"
                                    placeholder="Re-enter your password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary w-100 py-2 fw-semibold"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2" />
                                        Creating account...
                                    </>
                                ) : (
                                    "Create Account"
                                )}
                            </button>
                        </form>

                        <p className="text-center text-secondary mt-4 mb-0">
                            Already have an account?{" "}
                            <Link
                                to="/login"
                                className="text-primary text-decoration-none fw-semibold"
                            >
                                Login
                            </Link>
                        </p>
                    </div>
                </div>

                <p className="text-center text-secondary small mt-4">
                    © 2026 DevBoard. All rights reserved.
                </p>
            </div>
        </div>
    );
};

export default Register;
