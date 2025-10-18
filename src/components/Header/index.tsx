import { useState } from "react";
import styles from "./header.module.css";
import { AiOutlinePlusCircle } from "react-icons/ai";
import { uppercase } from "../../helpers/stringHelpers";

interface HeaderProps {
  onAddAssignment: (title: string) => void;
}

export function Header({ onAddAssignment }: HeaderProps) {
  const [assignmentInput, setAssignmentInput] = useState("");

  // Function to handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAssignmentInput(e.target.value);
  };

  // Function to handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (assignmentInput.trim()) {
      onAddAssignment(assignmentInput.trim());
      setAssignmentInput("");
    }
  };

  const isButtonDisabled = !assignmentInput.trim();

  return (
    <header className={styles.header}>
      {/* This is simply to show you how to use helper functions */}
      <h1>{uppercase("bcit")} Assignment Tracker</h1>
      <form className={styles.newAssignmentForm} onSubmit={handleSubmit}>
        <input 
          placeholder="Add a new assignment" 
          type="text" 
          value={assignmentInput}
          onChange={handleInputChange}
        />
        <button type="submit" disabled={isButtonDisabled}>
          Create <AiOutlinePlusCircle size={20} />
        </button>
      </form>
    </header>
  );
}
