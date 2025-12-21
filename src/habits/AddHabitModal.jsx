import React, { useState } from "react";
import { getAuth } from "firebase/auth";
import { createHabit } from "../services/habitServices";

const AddHabitModal = ({ onClose, onSave }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Habit title is required");
      return;
    }

    const auth = getAuth();
    const user = auth.currentUser;
    if (!user) return;

    setSaving(true);

    // ✅ OPTIMISTIC UI (instant)
    const tempHabit = {
      habitId: "temp-" + Date.now(),
      title,
      description,
    };

    onSave(tempHabit);
    onClose(); // 🔥 CLOSE IMMEDIATELY

    try {
      const savedHabit = await createHabit(user.uid, {
        title,
        description,
      });

      // 🔁 replace temp habit with real one
      onSave(savedHabit, tempHabit.habitId);
    } catch (err) {
      console.error(err);
      setError("Failed to save habit");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-md rounded-xl shadow-xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold mb-4">Add New Habit</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            autoFocus
            type="text"
            placeholder="Habit title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />

          <textarea
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 bg-indigo-600 text-white rounded"
            >
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddHabitModal;
