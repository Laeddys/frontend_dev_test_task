import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import ProductList from "../ProductList";
import { Product } from "../ProductList";
import { useRouter } from "next/navigation";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

global.fetch = jest.fn();

const mockIntersectionObserver = jest.fn();
mockIntersectionObserver.mockReturnValue({
  observe: () => null,
  unobserve: () => null,
  disconnect: () => null,
});
window.IntersectionObserver = mockIntersectionObserver;

const mockProducts: Product[] = [
  {
    id: 1,
    title: "Test Product 1",
    price: 29.99,
    category: "electronics",
    description: "Test description 1",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
    rating: { rate: 4.5, count: 120 },
  },
  {
    id: 2,
    title: "Test Product 2",
    price: 49.99,
    category: "clothing",
    description: "Test description 2",
    image: "https://fakestoreapi.com/img/81XH0e8fefL._AC_UY879_.jpg",
    rating: { rate: 4.0, count: 89 },
  },
  {
    id: 3,
    title: "Another Product",
    price: 19.99,
    category: "jewelery",
    description: "Test description 3",
    image: "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg",
  },
];

const mockRouter = {
  push: jest.fn(),
};

describe("ProductList", () => {
  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    (fetch as jest.Mock).mockClear();
    mockRouter.push.mockClear();
  });

  it("renders loading state initially", () => {
    (fetch as jest.Mock).mockImplementationOnce(() => new Promise(() => {}));

    render(<ProductList />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("renders products when data is fetched successfully", async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => mockProducts,
    });

    render(<ProductList />);

    await waitFor(() => {
      expect(screen.getByText("Test Product 1")).toBeInTheDocument();
      expect(screen.getByText("Test Product 2")).toBeInTheDocument();
      expect(screen.getByText("Another Product")).toBeInTheDocument();
    });
  });

  it("filters products based on search input", async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => mockProducts,
    });

    render(<ProductList />);

    await waitFor(() => {
      expect(screen.getByText("Test Product 1")).toBeInTheDocument();
    });

    // Simulate typing in search input
    const searchInput = screen.getByPlaceholderText(
      "Search products by name, category, or description..."
    );
    fireEvent.change(searchInput, { target: { value: "electronics" } });

    await waitFor(() => {
      expect(screen.getByText("Test Product 1")).toBeInTheDocument();
      expect(screen.queryByText("Test Product 2")).not.toBeInTheDocument();
      expect(screen.queryByText("Another Product")).not.toBeInTheDocument();
    });
  });

  it("displays no products message when no matches found", async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => mockProducts,
    });

    render(<ProductList />);

    await waitFor(() => {
      expect(screen.getByText("Test Product 1")).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText(
      "Search products by name, category, or description..."
    );
    fireEvent.change(searchInput, { target: { value: "nonexistent" } });

    await waitFor(() => {
      expect(screen.getByText("No products found")).toBeInTheDocument();
      expect(
        screen.getByText("Try adjusting your search terms")
      ).toBeInTheDocument();
    });
  });

  it("navigates to product details when product card is clicked", async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => mockProducts,
    });

    render(<ProductList />);

    await waitFor(() => {
      const productCard = screen.getByText("Test Product 1");
      fireEvent.click(productCard.closest("div")!);
    });

    expect(mockRouter.push).toHaveBeenCalledWith("/products/1");
  });

  it("handles API error gracefully", async () => {
    (fetch as jest.Mock).mockRejectedValueOnce(new Error("API Error"));

    render(<ProductList />);

    await waitFor(() => {
      expect(screen.queryByRole("status")).not.toBeInTheDocument();
    });
  });

  it("shows correct product count", async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => mockProducts,
    });

    render(<ProductList />);

    await waitFor(() => {
      expect(screen.getByText("Showing 3 products")).toBeInTheDocument();
    });
  });
});
