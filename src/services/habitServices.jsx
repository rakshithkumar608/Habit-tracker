import {
  collection,
  doc,
  addDoc,
  getDocs,
  updateDoc,
  query,
  where,
  orderBy,
  onSnapshot,
} from "firebase/firestore";

import { db } from "../firebase";

/* ---------------- HABITS ---------------- */

export const createHabit = async (userId, habitData) => {
  const docRef = await addDoc(collection(db, "habits"), {
    userId,
    ...habitData,
    isActive: true,
    createdAt: new Date(),
  });

  return { habitId: docRef.id, userId, ...habitData };
};

export const getHabits = async (userId) => {
  const q = query(
    collection(db, "habits"),
    where("userId", "==", userId),
    where("isActive", "==", true)
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({
    habitId: d.id,
    ...d.data(),
  }));
};

export const updateHabit = async (habitId, data) => {
  await updateDoc(doc(db, "habits", habitId), data);
};

export const deleteHabit = async (habitId) => {
  await updateDoc(doc(db, "habits", habitId), { isActive: false });
};

/* ---------------- HABIT ENTRIES ---------------- */

export const createHabitEntry = async (userId, habitId, date, completed) => {
  const docRef = await addDoc(collection(db, "habitEntries"), {
    userId,
    habitId,
    date,
    completed,
    createdAt: new Date(),
  });

  return { entryId: docRef.id, userId, habitId, date, completed };
};

export const getHabitEntries = async (userId, startDate, endDate) => {
  const q = query(
    collection(db, "habitEntries"),
    where("userId", "==", userId),
    orderBy("date"),
    where("date", ">=", startDate),
    where("date", "<=", endDate)
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({
    entryId: d.id,
    ...d.data(),
  }));
};

/* ---------------- REALTIME LISTENER ---------------- */

export const listenToHabitEntries = (userId, startDate, endDate, callback) => {
  const q = query(
    collection(db, "habitEntries"),
    where("userId", "==", userId),
    orderBy("date"),
    where("date", ">=", startDate),
    where("date", "<=", endDate)
  );

  return onSnapshot(q, (snapshot) => {
    const entries = snapshot.docs.map((d) => ({
      entryId: d.id,
      ...d.data(),
    }));
    callback(entries);
  });
};

/* ---------------- UPSERT ---------------- */

export const updateHabitEntry = async (userId, habitId, date, completed) => {
  const q = query(
    collection(db, "habitEntries"),
    where("userId", "==", userId),
    where("habitId", "==", habitId),
    where("date", "==", date)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    return createHabitEntry(userId, habitId, date, completed);
  }

  const entryDoc = snapshot.docs[0];
  await updateDoc(doc(db, "habitEntries", entryDoc.id), { completed });

  return {
    entryId: entryDoc.id,
    userId,
    habitId,
    date,
    completed,
  };
};
