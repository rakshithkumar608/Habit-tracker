import React, { useContext } from 'react'
import { AuthContext } from '../auth/AuthContext'
import { Link, useNavigate } from 'react-router-dom';
import { getAuth, signOut } from 'firebase/auth';

const Navbar = ({ toggleSidebar }) => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const auth = getAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error("Error signing out:", error);
      
    }
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <button
              onClick={toggleSidebar}
              className="md:hidden p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:bg-gray-700"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <Link to="/dashboard" className="shrink flex items-center">
              <span className="text-xl font-bold text-[#4f46e5]">
                Habit Tracker 2026
              </span>
            </Link>
            <div>
              <div className="flex items-center">
                <div className="hidden md:block">
                  <div className="ml-10 flex items-baseline space-x-4">
                    <Link
                      to="/dashboard"
                      className="text-gray-700 
                      bg-amber-400
                      hover:bg-amber-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                    >
                      Dashboard
                    </Link>
                    <Link
                      to="/analytics"
                      className="text-gray-700 
                      bg-green-400 hover:bg-green-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                    >
                      Analytics
                    </Link>

                    <Link
                      to="/profile"
                      className="text-gray-700 
                      bg-teal-500 hover:bg-teal-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                    >
                      Profile
                    </Link>
                  </div>
                </div>

                <div className="ml-4 flex items-center md:ml-6">
                  <div className="relative">
                    <div className="flex items-center">
                      <button
                        id="user-menu"
                        aria-haspopup="true"
                        className="flex text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4f46e5]"
                      >
                        <span className="sr-only">Open user menu</span>
                        <img
                          className="h-8 w-8 rounded-full"
                          src={
                            user?.photoURL ||
                            `https://ui-avatars.com/api/?name=${
                              user?.email || "User"
                            }&background=4f46e5&color=fff`
                          }
                          alt="User avatar"
                        />
                      </button>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-700">
                          {user?.displayName || user?.email}
                        </p>
                        <button
                          onClick={handleLogout}
                          className="text-xs 
                          bg-[#8b5cf6] text-white
                          p-2 rounded-xl font-semibold hover:text-gray-700"
                        >
                          Sign out
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar