import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductCard from "../ProductCard";

describe("ProductCard", () => {
  const product = {
    id: 1,
    title: "Test Product",
    price: 19.99,
    category: "Electronics",
    description: "Test description",
    image: "/test-image.jpg",
    rating: { rate: 4.5, count: 10 },
  };

  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();

    render(<ProductCard product={product} onClick={handleClick} />);

    await user.click(screen.getByRole("button"));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
