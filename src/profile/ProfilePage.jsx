import React, { useEffect, useState } from 'react'
import { getAuth, updateProfile } from "firebase/auth";
import UserInfo from './UserInfo';
import EditProfile from './EditProfile';
import NotificationSettings from "../notifications/NotificationSettings";

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const auth = getAuth();
    setUser(auth.currentUser);
    setLoading(false);
  }, []);

  const handleEditProfile = () => {
    setIsEditing(true);
  };

  const handleSaveProfile = async (updateData) => {
    try {
      const auth = getAuth();
      await updateProfile(auth.currentUser, updateData);
      setUser({ ...auth.currentUser, ...updateData });
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating profile:", error);
      
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }
  return (
    <div className="space-y-6">
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
          <p className="mt-1 text-gray-600">
            Manage your account settings and preferences
          </p>
        </div>
      </div>

      {isEditing ? (
        <EditProfile 
        user={user}
        onSave = {handleSaveProfile}
        onCancel = {handleCancelEdit}
        />
      ) : (
        <UserInfo 
        user = {user}
        onEdit = {handleEditProfile}
        />
      )}
      <NotificationSettings />
    </div>
  );
}

export default ProfilePage