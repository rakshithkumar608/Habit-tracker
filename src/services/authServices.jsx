import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from "firebase/auth";


// login auth
export const loginUser = async (email, password) => {
  const auth = getAuth();
  return await signInWithEmailAndPassword(auth, email, password);
};

// register auth

export const registerUser = async (email, password) => {
  const auth = getAuth();
  return await createUserWithEmailAndPassword(auth, email, password);
};

// logout auth
export const logoutUser = async () => {
  const auth = getAuth();
  return await signOut(auth);
};


//current user
export const getCurrentUser = () => {
  const auth = getAuth();
  return auth.currentUser;
};


