import React from "react";
import styles from "../styles/sidebar.module.css";

const Sidebar = ({ groups, onSelect, selectedId, openModal }) => {
  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.title}>Pocket Notes</h2>

      {/* Groups List */}
      <div className={styles.groupList}>
        {groups.map((g) => (
          <button
            key={g.id}
            onClick={() => onSelect(g.id)}
            className={`${styles.groupItem} ${
              selectedId === g.id ? styles.active : ""
            }`}
          >
            <div
              className={styles.groupIcon}
              style={{ background: g.color }}
            >
              {g.initials}
            </div>
            <span className={styles.groupName}>{g.name}</span>
          </button>
        ))}
      </div>

      {/* Floating + Button */}
      <button
        className={styles.addBtn}
        onClick={openModal}
        aria-label="Create new group"
      >
        +
      </button>
    </aside>
  );
};

export default Sidebar;
