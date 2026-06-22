import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {

    const { login } = useContext(AuthContext);

    const navigate = useNavigate();

    function handleLogin() {

        login();

        navigate("/dashboard");

    }

    return (

        <div className="h-screen flex items-center justify-center bg-gray-100">

            <div className="bg-white shadow-lg p-8 rounded-lg w-80">

                <h1 className="text-3xl font-bold mb-6 text-center">
                    Contact Manager
                </h1>

                <button
                    onClick={handleLogin}
                    className="bg-blue-600 w-full text-white py-2 rounded hover:bg-blue-700"
                >
                    Get Started
                </button>

            </div>

        </div>

    );

}

export default Login;