// src/firebase.js
import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  onSnapshot,
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// ---------- Auth ----------
export const registerUser = (email, password) =>
  createUserWithEmailAndPassword(auth, email, password);

export const loginUser = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

export const logoutUser = () => signOut(auth);

const errorMessages = {
  "auth/email-already-in-use": "An account with this email already exists.",
  "auth/invalid-email": "Enter a valid email address.",
  "auth/weak-password": "Password must be at least 6 characters.",
  "auth/invalid-credential": "Wrong email or password.",
  "auth/too-many-requests": "Too many attempts. Wait a few minutes and try again.",
};

export const getErrorMessage = (error) =>
  errorMessages[error?.code] ?? error?.message ?? "Something went wrong.";

// ---------- User Profiles & Roles: users/{uid} ----------
export const saveUserProfile = (uid, profile) =>
  setDoc(doc(db, "users", uid), {
    ...profile,
    createdAt: serverTimestamp(),
  });

export const getUserProfile = async (uid) => {
  const userDoc = await getDoc(doc(db, "users", uid));
  return userDoc.exists() ? userDoc.data() : null;
};

export const watchUserRole = (uid, callback) =>
  onSnapshot(
    doc(db, "users", uid),
    (snapshot) => callback(snapshot.exists() ? snapshot.data().role : null),
    (error) => {
      console.error(error);
      callback(null);
    }
  );

// ---------- Live Farm Support Tickets (replaces courses) ----------
const ticketsRef = collection(db, "tickets");

export const watchTickets = (callback) =>
  onSnapshot(query(ticketsRef, orderBy("createdAt", "desc")), (snapshot) =>
    callback(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })))
  );

export const addTicket = (ticket) =>
  addDoc(ticketsRef, {
    ...ticket,
    status: "open",
    createdAt: serverTimestamp(),
  });

export const updateTicket = (id, data) => updateDoc(doc(db, "tickets", id), data);

export const deleteTicket = (id) => deleteDoc(doc(db, "tickets", id));