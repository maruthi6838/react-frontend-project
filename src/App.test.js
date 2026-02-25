import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

// Mock all lazy loaded components
jest.mock("./Componant/layout/Navbar", () => () => <div>Navbar</div>);
jest.mock("./Componant/pages/Hero", () => () => <div>Hero</div>);
jest.mock("./Componant/layout/Footer", () => () => <div>Footer</div>);
jest.mock("./Componant/ui/Products", () => () => <div>Products</div>);
jest.mock("./Componant/ui/ProductDetails", () => () => <div>ProductDetails</div>);
jest.mock("./Componant/pages/Home", () => () => <div>Home</div>);

describe("App Routing", () => {

  test("renders home route correctly", async () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>
    );

    expect(await screen.findByText("Navbar")).toBeInTheDocument();
    expect(await screen.findByText("Hero")).toBeInTheDocument();
    expect(await screen.findByText("Home")).toBeInTheDocument();
    expect(await screen.findByText("Products")).toBeInTheDocument();
    expect(await screen.findByText("Footer")).toBeInTheDocument();
  });

  test("renders product details route", async () => {
    render(
      <MemoryRouter initialEntries={["/product/1"]}>
        <App />
      </MemoryRouter>
      );

    expect(await screen.findByText("ProductDetails")).toBeInTheDocument();
  });

});
