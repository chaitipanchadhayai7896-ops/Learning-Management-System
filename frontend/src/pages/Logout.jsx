


import React, { useState } from "react";
import axios from "axios";

function Logout() {

    const [logout, setLogout] = useState(false);

    async function handleLogout() {
        try {
            const response = await axios.post(
                "http://localhost:8000/lms/logout",
                {},
                {
                    withCredentials: true
                }
            );

            setLogout(true);

        } catch (error) {
            alert(error.response?.data?.message || "Logout failed");
        }
    }

    return (
        <div className="auth-page">

            {!logout ? (
                <>
                    <h1>Logout</h1>

                    <p>Are you sure you want to logout?</p>

                    <button onClick={handleLogout}>
                        Logout
                    </button>
                </>
            ) : (
                <>
                    <h2>User logout successful!</h2>

                    <p>You have been logged out successfully.</p>

                    <a href="/login">Go to Login</a>
                </>
            )}

        </div>
    );
}

export default Logout;
