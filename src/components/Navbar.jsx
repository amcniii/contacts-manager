import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
function Navbar() {

    const { logout } = useContext(AuthContext);

    return (

        <nav className="bg-blue-600 text-white p-4 flex justify-between">

            <h1 className="font-bold text-xl">
                Contact Manager
            </h1>

            <div className="space-x-5">

                <Link to="/dashboard">
                    Dashboard
                </Link>

                <Link to="/contacts">
                    Contacts
                </Link>

                <button
                    onClick={logout}
                    className="bg-red-500 px-3 py-1 rounded"
                >
                    Exit
                </button>

            </div>

        </nav>

    );

}

export default Navbar;