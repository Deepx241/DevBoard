
import React, { useState } from "react";
import { Link, useHistory } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
    const { login } = useAuth();
    const history = useHistory();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            setLoading(true);

            await login(email, password);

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
                        Your workspace. Your progress. Your projects.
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
                            Welcome back!
                        </h3>

                        <p className="text-secondary mb-4">
                            Login to continue to DevBoard.
                        </p>

                        {error && (
                            <div className="alert alert-danger" role="alert">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label text-light">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    className="form-control bg-dark text-white border-secondary"
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="mb-4">
                                <div className="d-flex justify-content-between">
                                    <label className="form-label text-light">
                                        Password
                                    </label>
                                </div>

                                <div className="input-group">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        className="form-control bg-dark text-white border-secondary"
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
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

                            <button
                                type="submit"
                                className="btn btn-primary w-100 py-2 fw-semibold"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2" />
                                        Logging in...
                                    </>
                                ) : (
                                    "Login"
                                )}
                            </button>
                        </form>

                        <p className="text-center text-secondary mt-4 mb-0">
                            Don't have an account?{" "}
                            <Link
                                to="/register"
                                className="text-primary text-decoration-none fw-semibold"
                            >
                                Create Account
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

export default Login;
