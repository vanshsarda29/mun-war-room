// src/services/directiveService.js
// Service for CRUD operations on user directives in Firestore

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

/**
 * @param {Object} directive - { userId, title, description, category }
 */
export const addDirective = async (directive) => {
  const directivesRef = collection(db, "directives");
  const docRef = await addDoc(directivesRef, {
    ...directive,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};

/**
 * @param {string} userId - The UID of the logged-in user
 * @returns {Array} Array of directive objects
 */
export const getUserDirectives = async (userId) => {
  const directivesRef = collection(db, "directives");
  const q = query(
    directivesRef,
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);

  const directives = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  return directives;
};

/**
 * @param {string} id - Firestore document ID
 */
export const deleteDirective = async (id) => {
  const directiveRef = doc(db, "directives", id);
  await deleteDoc(directiveRef);
};
