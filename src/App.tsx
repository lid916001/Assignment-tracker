import { useState } from "react";
import { Header } from "./components/Header";
import { Assignments, AssignmentType } from "./components/Assignments";

function App() {
  const [assignments, setAssignments] = useState<AssignmentType[]>([]);

  // To add a new assignment
  const addAssignment = (title: string) => {
    const newAssignment: AssignmentType = {
      id: Date.now().toString(),
      title: title.trim(),
      completed: false,
    };
    setAssignments([...assignments, newAssignment]);
  };

  // To delete an assignment
  const deleteAssignment = (id: string) => {
    setAssignments(assignments.filter(assignment => assignment.id !== id));
  };

  // To toggle assignment completion
  const toggleAssignment = (id: string) => {
    setAssignments(assignments.map(assignment => 
      assignment.id === id ? { ...assignment, completed: !assignment.completed }: assignment
    ));
  };

  return (
    <>
      <Header onAddAssignment={addAssignment} />
      <Assignments 
        assignments={assignments} 
        onDeleteAssignment={deleteAssignment}
        onToggleAssignment={toggleAssignment}
      />
    </>
  );
}

export default App;
