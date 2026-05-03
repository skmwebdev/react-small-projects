import React, { useState } from "react";
import { Container, Paper } from "@mui/material";
import "./TodoApp.css";
import AddTodoForm from "./AddTodo";
import TodoList from "./TodoList";
import { useDispatch } from "react-redux";
import { addTodo, editTodo } from "../actions";
import TodoFooter from "./TodoFooter";
import TodoHeader from "./TodoHeader";

interface Todo {
  id: number;
  text: string;
}

const TodoApp: React.FC = () => {
  const dispatch = useDispatch();
  const [editItem, setEditItem] = useState<Todo | null>(null);

  const handleSubmit = (text: string) => {
    console.log("Todo App - Submit:", text);
    if (editItem) {
      dispatch(editTodo({ message: { text }, id: editItem.id }));
      setEditItem(null);
      return;
    }

    dispatch(addTodo({ text, id: Date.now() }));
  };

  const handleEditClick = (todo: Todo) => {
    console.log("Todo App - Edit Click:", todo);
    setEditItem(todo);
  };

  return (
    <Container maxWidth="xl" className="todo-container">
      <Paper elevation={3} className="todo-paper">
        <TodoHeader />
        <AddTodoForm
          initialText={editItem?.text ?? ""}
          editing={Boolean(editItem)}
          onSubmit={handleSubmit}
        />
        <TodoList onEdit={handleEditClick} />
        <TodoFooter />
      </Paper>
    </Container>
  );
};

export default TodoApp;
