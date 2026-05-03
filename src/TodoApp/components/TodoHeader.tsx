import { Box, Typography } from "@mui/material";
import React from "react";

function TodoHeader() {
  return (
    <Box className="todo-header">
      <Typography variant="h4" component="h3" className="todo-title">
        Todo App
      </Typography>
    </Box>
  );
}

export default TodoHeader;
