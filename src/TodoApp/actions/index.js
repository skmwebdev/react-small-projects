import {
  ADD_TODO,
  DELETE_TODO,
  UPDATE_TODO,
  CLEAR_ALL_TODOS
} from "./actionsType";

export const addTodo = message => ({
  type: ADD_TODO,
  message
});

export const deleteTodo = id => ({
  type: DELETE_TODO,
  id
});

export const editTodo = ({ message, id }) => ({
  type: UPDATE_TODO,
  message,
  id
});

export const clearAllTodos = () => ({
  type: CLEAR_ALL_TODOS
});
