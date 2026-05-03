import { render, screen, fireEvent } from "@testing-library/react";
import TodoHeader from "../../components/TodoHeader";
describe("TodoHeader", () => {
  test("renders the header with correct text", () => {
    render(<TodoHeader />);
    const headerElement = screen.getByText(/Todo App/i);
    expect(headerElement).toBeInTheDocument();
  });
});
