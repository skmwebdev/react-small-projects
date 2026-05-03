import {
  ADD_TODO,
  DELETE_TODO,
  UPDATE_TODO,
  CLEAR_ALL_TODOS
} from "../actions/actionsType";

const initialState = {
  data: []
};

const todos = (state = initialState, action) => {
  console.log("[todos reducer] state:", state, "action:", action);
  switch (action.type) {
    case ADD_TODO:
      return {
        ...state,
        data: [...state.data, action.message]
      };
    case DELETE_TODO:
      return {
        ...state,
        data: state.data.filter(todo => todo.id !== action.id)
      };
    case UPDATE_TODO:
      return {
        ...state,
        data: state.data.map(
          todo =>
            todo.id === action.id ? { ...todo, ...action.message } : todo
        )
      };
    case CLEAR_ALL_TODOS:
      return {
        ...state,
        data: []
      };
    default:
      return state;
  }
};

export default todos;
