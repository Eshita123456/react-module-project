import React, { useEffect, useRef, useState } from "react";
import styles from "../styles/modal.module.css";
import { toast } from "react-toastify";

const COLORS = ["#0047FF", "#F7437F", "#8B5CF6", "#FF7A00", "#22C55E", "#00B2A9"];

const getInitials = (name) => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  if (words.length === 1) return words[0][0].toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
};

const GroupModal = ({ close, groups, setGroups, onCreated }) => {
  const [name, setName] = useState("");
  const [color, setColor] = useState(COLORS[0]);
  const modalRef = useRef(null);

  // ✅ Close on outside click
  useEffect(() => {
    const onClick = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) close();
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [close]);

  const handleCreate = () => {
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      toast.error("⚠️ Group name must be at least 2 characters.");
      return;
    }

    // ✅ Check for duplicates
    const exists = groups.some(
      (g) => g.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (exists) {
      toast.error("❌ Group name already exists!");
      return;
    }

    // ✅ Create new group
    const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
    const newGroup = {
      id,
      name: trimmed,
      color,
      initials: getInitials(trimmed),
      notes: [],
    };

    // update state instantly
    setGroups([newGroup, ...groups]);
    onCreated?.(newGroup);

    toast.success(`✅ Group "${trimmed}" created successfully!`);
    close();
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal} ref={modalRef}>
        <h3 className={styles.heading}>Create New group</h3>

        {/* Group Name */}
        <div className={styles.inlineRow}>
          <label htmlFor="groupName" className={styles.inlineLabel}>
            Group Name
          </label>
          <input
            id="groupName"
            className={styles.inlineInput}
            type="text"
            placeholder="Enter group name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Colors */}
        <div className={styles.inlineRow}>
          <span className={styles.inlineLabel}>Choose colour</span>
          <div className={styles.swatches}>
            {COLORS.map((c) => (
              <button
                key={c}
                type="button"
                className={`${styles.swatch} ${
                  c === color ? styles.swatchActive : ""
                }`}
                style={{ background: c }}
                onClick={() => setColor(c)}
              />
            ))}
          </div>
        </div>

        {/* Create Button */}
        <div className={styles.actions}>
          <button className={styles.createBtn} onClick={handleCreate}>
            Create
          </button>
        </div>
      </div>
    </div>
  );
};

export default GroupModal;
