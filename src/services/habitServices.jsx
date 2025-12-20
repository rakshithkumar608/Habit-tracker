import {
  collection,
  doc,
  addDoc,
  getDocs,
  updateDoc,
  query,
  where,
  orderBy,
} from "firebase/firestore";


import { db } from "../app/App";



export const createHabit = async (userId, habitData) => {
  try {
    const docRef = await addDoc(collection(db, "habits"), {
      userId,
      ...habitData,
      isActive: true,
      createdAt: new Date(),
    });

    return { habitId: docRef.id, userId, ...habitData };
  } catch (err) {
    console.error("Error creating habit:", err);
    throw err;
  }
};

export const getHabits = async (userId) => {
  try {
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
  } catch (err) {
    console.error("Error fetching habits:", err);
    throw err;
  }
};

export const updateHabit = async (habitId, data) => {
  try {
    await updateDoc(doc(db, "habits", habitId), data);
  } catch (err) {
    console.error("Error updating habit:", err);
    throw err;
  }
};

export const deleteHabit = async (habitId) => {
  try {
    await updateDoc(doc(db, "habits", habitId), { isActive: false });
  } catch (err) {
    console.error("Error deleting habit:", err);
    throw err;
  }
};

/* ---------------- HABIT ENTRIES ---------------- */

export const createHabitEntry = async (userId, habitId, date, completed) => {
  try {
    const docRef = await addDoc(collection(db, "habitEntries"), {
      userId,
      habitId,
      date,
      completed,
      createdAt: new Date(),
    });

    return { entryId: docRef.id, userId, habitId, date, completed };
  } catch (err) {
    console.error("Error creating entry:", err);
    throw err;
  }
};

export const getHabitEntries = async (userId, startDate, endDate) => {
  try {
    const q = query(
      collection(db, "habitEntries"),
      where("userId", "==", userId),
      where("date", ">=", startDate),
      where("date", "<=", endDate),
      orderBy("date")
    );

    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({
      entryId: d.id,
      ...d.data(),
    }));
  } catch (err) {
    console.error("Error fetching entries:", err);
    throw err;
  }
};

export const updateHabitEntry = async (userId, habitId, date, completed) => {
  try {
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
    await updateDoc(doc(db, "habitEntries", entryDoc.id), {
      completed,
    });

    return { entryId: entryDoc.id, userId, habitId, date, completed };
  } catch (err) {
    console.error("Error updating entry:", err);
    throw err;
  }
};
