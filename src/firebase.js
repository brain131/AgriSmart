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

export async function uploadCropGuideImage(file, userId = "agronomist") {
  const cloudName =
    import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "aq2dowj9";
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  if (!uploadPreset) {
    throw new Error("Missing VITE_CLOUDINARY_UPLOAD_PRESET in your .env file.");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);
  formData.append("folder", `agrismart/crop-guides/${userId}`);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  const data = await response.json();
  if (!response.ok || !data.secure_url) {
    throw new Error(data?.error?.message || "Cloudinary image upload failed.");
  }

  return data.secure_url;
}

export async function addCropGuide(guideData) {
  return addDoc(collection(db, "cropGuides"), {
    ...guideData,
    createdAt: serverTimestamp(),
  });
}

export function watchCropGuides(callback) {
  const q = query(collection(db, "cropGuides"), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snapshot) => {
    const items = snapshot.docs.map((docSnap) => ({
      docId: docSnap.id,
      ...docSnap.data(),
    }));
    callback(items);
  });
}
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
export function watchLedgerEntries(uid, callback, onError) {
  if (!uid) {
    callback([])
    return () => {}
  }

  const q = query(
    collection(db, "users", uid, "ledgerEntries"),
    orderBy("createdAt", "desc")
  )

  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }))
      callback(items)
    },
    (error) => {
      console.error("watchLedgerEntries error:", error)
      if (onError) onError(error)
    }
  )
}

export async function addLedgerEntry(uid, entryData) {
  if (!uid) throw new Error("You must be signed in to save ledger entries.")

  return addDoc(collection(db, "users", uid, "ledgerEntries"), {
    ...entryData,
    createdAt: serverTimestamp(),
  })
}

export async function deleteLedgerEntry(uid, entryId) {
  if (!uid) throw new Error("You must be signed in to delete ledger entries.")

  return deleteDoc(doc(db, "users", uid, "ledgerEntries", entryId))
}