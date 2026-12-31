
import React from "react";
import { Route, Redirect } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const ProtectedRoute = ({ component: Component, ...rest }) => {
    const { user, loading } = useAuth();

    return (
        <Route
            {...rest}
            render={(props) => {
                if (loading) {
                    return (
                        <div className="d-flex justify-content-center align-items-center vh-100">
                            <div className="spinner-border text-primary" />
                        </div>
                    );
                }

                if (!user) {
                    return (
                        <Redirect to="/login" />
                    );
                }

                return <Component {...props} />;
            }}
        />
    );
};

export default ProtectedRoute;
