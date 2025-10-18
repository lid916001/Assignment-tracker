import styles from "./assignment.module.css";
import { TbTrash } from "react-icons/tb";

interface AssignmentProps {
  id: string;
  title: string;
  completed: boolean;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}

export function Assignment({ id, title, completed, onDelete, onToggle }: AssignmentProps) {
  return (
    <div className={styles.assignment}>
      <button 
        className={`${styles.checkContainer} ${completed ? styles.checked : ""}`}
        onClick={() => onToggle(id)}
      >
        <div />
      </button>

      <p className={completed ? styles.textCompleted : ""}>{title}</p>

      <button 
        className={styles.deleteButton}
        onClick={() => onDelete(id)}
      >
        <TbTrash size={20} />
      </button>
    </div>
  );
}
