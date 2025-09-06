// BlogDetail.test.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import BlogDetail from "@/components/BlogDetail";

// Mock react-hot-toast
jest.mock("react-hot-toast", () => ({
  success: jest.fn(),
}));

describe("BlogDetail component", () => {
  const mockProps = {
    id: 1,
    title: "Test Blog Post",
    content: "This is test content for the blog post",
    img: "/test-image.jpg",
    description: "<p>Test description</p>"
  };

  it("renders blog details correctly", () => {
    render(<BlogDetail {...mockProps} />);
    
    expect(screen.getByText("Test Blog Post")).toBeInTheDocument();
    expect(screen.getByText("This is test content for the blog post")).toBeInTheDocument();
    expect(screen.getByText("❤️ Like")).toBeInTheDocument();
  });

  it("renders image with correct alt text", () => {
    render(<BlogDetail {...mockProps} />);
    
    const image = screen.getByAltText("Test Blog Post");
    expect(image).toBeInTheDocument();
    // Next.js Image component transforms the src, so we check if it contains the original path
    expect(image).toHaveAttribute("src", expect.stringContaining("test-image.jpg"));
  });

  it("handles like button click", () => {
    const toast = jest.requireMock("react-hot-toast");
    render(<BlogDetail {...mockProps} />);
    
    const likeButton = screen.getByText("❤️ Like");
    fireEvent.click(likeButton);
    
    expect(toast.success).toHaveBeenCalledWith('You liked "Test Blog Post"');
  });

  it("renders description HTML content", () => {
    render(<BlogDetail {...mockProps} />);
    
    expect(screen.getByText("Test description")).toBeInTheDocument();
  });

  it("renders with default description when not provided", () => {
    const propsWithoutDescription = {
      id: 1,
      title: "Test Post",
      content: "Test content",
      img: "/test.jpg"
    };
    
    render(<BlogDetail {...propsWithoutDescription} />);
    
    expect(screen.getByText("Test Post")).toBeInTheDocument();
    expect(screen.getByText("Test content")).toBeInTheDocument();
  });
});
