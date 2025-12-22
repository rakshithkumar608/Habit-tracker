import React from 'react'

const UserInfo = ({ user, onEdit }) => {
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="px-4 py-5 sm:p-6">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <img
              className="h-20 w-20 rounded-full"
              src={
                user?.photoURL ||
                `https://ui-avatars.com/api/?name=${
                  user?.email || "User"
                }&background=4f46e5&color=fff`
              }
              alt="Profile"
            />
          </div>
          <div className="ml-6 flex-1">
            <h3 className="text-lg leading-6  font-medium text-gray-900">
              {user?.displayName || "User"}
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              {user?.email}
            </p>
          </div>
          <div className="ml-6">
            <button
              onClick={onEdit}
              className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4f46e5]"
            >
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200">
        <dl>
          <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
            <dt className="text-sm font-medium text-gray-500">Full name</dt>
            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              {user?.displayName || "Not set"}
            </dd>
          </div>
          <div className="bg-white px-4 py-5 sm:grid-cols-3 sm:gap-4 sm:px-6">
            <dt className="text-sm font-medium text-gray-500">Email address</dt>
            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              {user?.email}
            </dd>
          </div>

          <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
            <dt className="text-sm font-medium text-gray-500">
              Account Created
            </dt>
            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              {user?.metadata?.creationTime
                ? new Date(user.metadata.creationTime).toLocaleDateString()
                : "Unknown"}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

export default UserInfo