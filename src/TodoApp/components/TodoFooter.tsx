import { Box, Button, Typography } from "@mui/material";
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearAllTodos } from "../actions";

function TodoFooter() {
  const todos = useSelector((state: any) => state.todos.data);
  const dispatch = useDispatch();

  const handleClearAll = () => {
    dispatch(clearAllTodos());
  };

  return (
    <Box className="todo-footer">
      <Typography variant="body2" className="pending-text">
        You have {todos.length} pending tasks
      </Typography>
      <Button
        variant="contained"
        color="secondary"
        onClick={handleClearAll}
        className="clear-button"
      >
        Clear All
      </Button>
    </Box>
  );
}

export default TodoFooter;
