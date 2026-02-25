import { render, screen, fireEvent } from "@testing-library/react";
import Cart from "../ui/Cart";

const mockProducts = [
    {
        id: 1,
        name: "Shirt",
        category: "Clothing",
        price: 500,
        image: "shirt.jpg",
    },
    {
        id: 2,
        name: "Apple",
        category: "Fruits",
        price: 100,
        image: "apple.jpg",
    },
];

describe("Cart Component", () => {

    test("renders heading correctly", () => {
        render(<Cart products={mockProducts} addToCart={jest.fn()} />);
        expect(screen.getByText("All Category")).toBeInTheDocument();
    });

    test("renders all category buttons", () => {
        render(<Cart products={mockProducts} addToCart={jest.fn()} />);

        const categories = [
            "All",
            "Clothing",
            "Shoes",
            "Electrical",
            "Fruits",
            "Vegetable",
        ];

        categories.forEach(category => {
            expect(
                screen.getByRole("button", { name: category })
            ).toBeInTheDocument();
        });
    });

    test("renders all products by default", () => {
        render(<Cart products={mockProducts} addToCart={jest.fn()} />);

        expect(screen.getByText("Shirt")).toBeInTheDocument();
        expect(screen.getByText("Apple")).toBeInTheDocument();
    });

    test("filters products when category is clicked", () => {
        render(<Cart products={mockProducts} addToCart={jest.fn()} />);

        fireEvent.click(
            screen.getByRole("button", { name: "Clothing" })
        );

        expect(screen.getByText("Shirt")).toBeInTheDocument();
        expect(screen.queryByText("Apple")).not.toBeInTheDocument();
    });

    test("shows 'No Products Found' when category has no items", () => {
        render(<Cart products={mockProducts} addToCart={jest.fn()} />);

        fireEvent.click(screen.getByText("Shoes"));

        expect(screen.getByText("No Products Found")).toBeInTheDocument();
    });

    test("calls addToCart when button is clicked", () => {
        const mockAddToCart = jest.fn();

        render(<Cart products={mockProducts} addToCart={mockAddToCart} />);

        const addButton = screen.getAllByText("Add to Cart")[0];
        fireEvent.click(addButton);

        expect(mockAddToCart).toHaveBeenCalledTimes(1);
        expect(mockAddToCart).toHaveBeenCalledWith(mockProducts[0]);
    });

});