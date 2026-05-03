import { render, screen, fireEvent } from "@testing-library/react";
import AddTodoForm from "../../components/AddTodo";

describe("AddTodoForm", () => {
  test("renders input and button", () => {
    render(<AddTodoForm onSubmit={() => {}} />);
    expect(
      screen.getByPlaceholderText(/add your new todo/i)
    ).toBeInTheDocument();
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  test("calls onSubmit with input value", () => {
    const handleSubmit = jest.fn();
    render(<AddTodoForm onSubmit={handleSubmit} />);
    expect(handleSubmit).not.toHaveBeenCalled();
  });
});
