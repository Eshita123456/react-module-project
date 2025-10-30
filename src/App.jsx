import React, { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import NotesArea from "./components/NotesArea";
import GroupModal from "./components/GroupModal";
import { loadData, saveData } from "./utils/storage";

const App = () => {
  const [groups, setGroups] = useState([]); 
  const [selectedId, setSelectedId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // ✅ Load groups from localStorage on first mount
  useEffect(() => {
    const stored = loadData("groups", []);
    if (stored && Array.isArray(stored)) {
      setGroups(stored);
    }
  }, []);

  // ✅ Save groups whenever they change
  useEffect(() => {
    if (groups.length > 0) {
      saveData("groups", groups);
    }
  }, [groups]);

  // ✅ Responsive check
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const selectedGroup = groups.find((g) => g.id === selectedId) || null;

  // ✅ When a new group is created
  const handleGroupCreated = (newGroup) => {
    const filtered = groups.filter(
      (g) => g.name.toLowerCase() !== newGroup.name.toLowerCase()
    );

    const updated = [newGroup, ...filtered]; // add new group at top
    setGroups(updated);
    saveData("groups", updated); // also save to localStorage
    setSelectedId(null); // stay on illustration until click
  };

  return (
    <div className="app" style={{ display: "flex", height: "100vh" }}>
      {isMobile ? (
        selectedGroup ? (
          <NotesArea
            groups={groups}
            setGroups={setGroups}
            selectedGroup={selectedGroup}
            goBack={() => setSelectedId(null)}
          />
        ) : (
          <Sidebar
            groups={groups}
            onSelect={(id) => setSelectedId(id)}
            selectedId={selectedId}
            openModal={() => setIsModalOpen(true)}
          />
        )
      ) : (
        <>
          <Sidebar
            groups={groups}
            onSelect={(id) => setSelectedId(id)}
            selectedId={selectedId}
            openModal={() => setIsModalOpen(true)}
          />
          {/* ✅ Show illustration when no group is selected */}
          <NotesArea
            groups={groups}
            setGroups={setGroups}
            selectedGroup={selectedGroup}
          />
        </>
      )}

      {isModalOpen && (
        <GroupModal
          close={() => setIsModalOpen(false)}
          groups={groups}
          setGroups={setGroups}
          onCreated={handleGroupCreated}
        />
      )}
    </div>
  );
};

export default App;
