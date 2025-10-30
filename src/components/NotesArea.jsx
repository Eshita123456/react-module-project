import React, { useMemo, useState } from "react";
import styles from "../styles/notes.module.css";

const formatDate = (d) => {
  const date = new Date(d);
  const opts = { day: "numeric", month: "short", year: "numeric" };
  const dateStr = date.toLocaleDateString(undefined, opts);
  const timeStr = date.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
  return `${dateStr} • ${timeStr}`;
};

const NotesArea = ({ groups, setGroups, selectedGroup, goBack }) => {
  const [text, setText] = useState("");

  const notes = useMemo(() => selectedGroup?.notes || [], [selectedGroup]);

  const addNote = () => {
    const body = text.trim();
    if (!selectedGroup || !body) return;
    const updated = groups.map((g) =>
      g.id === selectedGroup.id
        ? {
            ...g,
            notes: [
              ...g.notes,
              {
                id: Date.now(),
                body,
                createdAt: Date.now(),
                updatedAt: Date.now(),
              },
            ],
          }
        : g
    );
    setGroups(updated);
    setText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      addNote();
    }
  };

  // ✅ Intro placeholder
  if (!selectedGroup) {
    return (
      <section className={styles.placeholder}>
        <div className={styles.hero}>
          <img
            src="/illustration.png"
            alt="Pocket Notes Illustration"
            className={styles.heroImg}
          />
          <h1 className={styles.heroTitle}>Pocket Notes</h1>
          <p className={styles.heroSub}>
            Send and receive messages without keeping your phone online.
            <br />
            Use Pocket Notes on up to 4 linked devices and 1 mobile phone.
          </p>
        </div>
        <div className={styles.e2e}>🔒 end-to-end encrypted</div>
      </section>
    );
  }

  // ✅ Notes area when group selected
  return (
    <section className={styles.notesArea}>
      <header className={styles.header}>
        {goBack && (
          <button className={styles.backBtn} onClick={goBack}>
            ←
          </button>
        )}
        <div
          className={styles.groupIcon}
          style={{ background: selectedGroup.color }}
        >
          {selectedGroup.initials}
        </div>
        <h3 className={styles.groupTitle}>{selectedGroup.name}</h3>
      </header>

      <div className={styles.list}>
        {notes.map((n) => (
          <article key={n.id} className={styles.card}>
            <p className={styles.cardBody}>{n.body}</p>
            <span className={styles.cardMeta}>{formatDate(n.updatedAt)}</span>
          </article>
        ))}
      </div>

      <div className={styles.inputBar}>
        <textarea
          className={styles.textarea}
          placeholder="Enter your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          className={`${styles.sendBtn} ${
            text.trim() ? styles.sendActive : ""
          }`}
          onClick={addNote}
          aria-label="Send note"
        >
          ➤
        </button>
      </div>
    </section>
  );
};

export default NotesArea;
