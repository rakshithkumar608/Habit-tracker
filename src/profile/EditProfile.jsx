import React, { useState } from 'react'

const EditProfile = ({ user, onSave, onCancel}) => {
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [photoURL, setPhotoURL] = useState(user?.photoURL || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!displayName.trim()) {
      setError("Display name is required");
      return;
    }
    setLoading(true);
    setError('');

    try {
      await onSave({
        displayName,
        photoURL
      });
    } catch (error) {
      setError("Failed to update profile. Please try again.", error);
    } finally {
      setLoading(false);
    }
  };
  
  
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <form onSubmit={handleSubmit}>
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Edit Profile
          </h3>

          {error && (
            <div
              className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
              role="alert"
            >
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          <div className="space-y-6">
            <div>
              <label
                htmlFor="display-name"
                className="block text-sm font-medium text-gray-700"
              >
                Display Name
              </label>
              <input
                type="text"
                id="display-name"
                name="display-name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="photo-url"
                className="block text-sm font-medium text-gray-700"
              >
                Photo URL
              </label>
              <input
                type="text"
                id="photo-url"
                name="photo-url"
                value={photoURL}
                onChange={(e) => setPhotoURL(e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              />
            </div>

            {photoURL && (
              <div>
                <p className="block text-sm font-medium text-gray-700 mb-2">
                  Preview
                </p>
                <img
                  className="h-16 w-16 rounded-full"
                  src={photoURL}
                  alt="Profile preview"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://ui-avatars.com/api/?name=${
                      displayName || "User"
                    }&background=4f46e5&color=fff`;
                  }}
                />
              </div>
            )}
          </div>
        </div>

        <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
          <button className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2
          bg-[#4f46e5] text-base font-medium text-white hover:bg-[#6366f1] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4f46e5] sm:ml-3 sm:w-auto sm:text-sm text-center p-2">
            {loading ? "Saving..." : "Save Changes"}
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4f46e5]sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditProfile