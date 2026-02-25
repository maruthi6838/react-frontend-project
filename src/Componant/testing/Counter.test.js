import {render, screen, fireEvent} from "@testing-library/react"
import Counter from "./Counter";

test("show initail value 0",()=>{
    render(<Counter/>);
    expect(screen.getByText("0")).toBeInTheDocument();
});
test("increments when button clicked",() => {
    render(<Counter/>);
    fireEvent.click(screen.getByText("Increment"));
    expect(screen.getByText("1")).toBeInTheDocument();
});