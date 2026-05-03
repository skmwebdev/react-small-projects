import React, { useEffect, useState } from "react";
import { TextField } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";

interface AddTodoFormProps {
  initialText?: string;
  editing?: boolean;
  onSubmit: (text: string) => void;
}

function AddTodoForm({
  initialText = "",
  editing = false,
  onSubmit
}: AddTodoFormProps) {
  const [tasks, setTasks] = useState("");

  useEffect(() => {
    console.log("AddTodoForm - useEffect:", initialText);
    setTasks(initialText);
  }, [initialText]);

  function handleInputChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setTasks(e.target.value);
  }

  function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    console.log("AddTodoForm - Submit:", tasks);
    e.preventDefault();
    if (!tasks.trim()) return;
    onSubmit(tasks.trim());
    setTasks("");
  }

  return (
    <form onSubmit={handleFormSubmit} className="todo-input-section">
      <TextField
        fullWidth
        placeholder="Add your new todo"
        value={tasks}
        onChange={handleInputChange}
        variant="outlined"
        size="small"
      />
      <button disabled={!tasks.trim()} color="secondary" className="add-button">
        {editing ? <EditIcon /> : <AddIcon />}
      </button>
    </form>
  );
}

export default AddTodoForm;
