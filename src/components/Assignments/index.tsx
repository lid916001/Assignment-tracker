import { Assignment } from "../Assignment";
import styles from "./assignments.module.css";

export interface AssignmentType {
  id: string;
  title: string;
  completed: boolean;
}

interface AssignmentsProps {
  assignments: AssignmentType[];
  onDeleteAssignment: (id: string) => void;
  onToggleAssignment: (id: string) => void;
}

export function Assignments({ assignments, onDeleteAssignment, onToggleAssignment }: AssignmentsProps) {
  const totalAssignments = assignments.length;
  const completedAssignments = assignments.filter(assignment => assignment.completed).length;

  return (
    <section className={styles.assignments}>
      <header className={styles.header}>
        <div>
          <p>Created Assignments</p>
          <span>{totalAssignments}</span>
        </div>

        <div>
          <p className={styles.textPurple}>Completed Assignments</p>
          <span>{completedAssignments} of {totalAssignments}</span>
        </div>
      </header>

      <div className={styles.list}>
        {assignments.map((assignment) => (
          <Assignment 
            key={assignment.id} 
            id={assignment.id}
            title={assignment.title} 
            completed={assignment.completed}
            onDelete={onDeleteAssignment}
            onToggle={onToggleAssignment}
          />
        ))}
      </div>
    </section>
  );
}
