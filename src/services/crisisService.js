// src/services/crisisService.js
// Service for fetching crisis updates from Firestore

import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "./firebase";

/**
 * Fetch all crisis documents from the "crises" collection.
 * Returns an array of crisis objects sorted by createdAt (newest first).
 */
export const getAllCrises = async () => {
  const crisesRef = collection(db, "crises");
  const q = query(crisesRef, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);

  const crises = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  return crises;
};
