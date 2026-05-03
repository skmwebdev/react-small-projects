import React from "react";
import { List, ListItem, ListItemText, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { useDispatch, useSelector } from "react-redux";
import { deleteTodo } from "../actions";

interface TodoListProps {
  onEdit: (todo: { id: number; text: string }) => void;
}

function TodoList({ onEdit }: TodoListProps) {
  const dispatch = useDispatch();
  const handleDeleteTodo = (id: number) => {
    dispatch(deleteTodo(id));
  };

  const taskListObj = useSelector((state: any) => state.todos.data);
  return (
    <List className="todo-list">
      {taskListObj.map((todoItem: any) => (
        <ListItem key={todoItem.id} className="todo-item">
          <ListItemText primary={todoItem.text} />
          <IconButton
            edge="end"
            onClick={() => onEdit({ id: todoItem.id, text: todoItem.text })}
            className="edit-button"
            style={{ marginRight: "5px" }}
          >
            <EditIcon />
          </IconButton>
          <IconButton
            edge="end"
            onClick={() => handleDeleteTodo(todoItem.id)}
            className="delete-button"
          >
            <DeleteIcon />
          </IconButton>
        </ListItem>
      ))}
    </List>
  );
}

export default TodoList;
