// api.test.ts
import axios from "axios";

// --- function under test ---
export const fetchPosts = async () => {
  const res = await axios.get("/api/posts");
  return Array.isArray(res.data) ? { posts: res.data } : res.data;
};

// --- mock axios ---
jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("fetchPosts API", () => {
  it("should fetch posts and return wrapped in { posts }", async () => {
    const mockData = [
      { id: 1, title: "First Post", content: "Hello world", image: "/img1.jpg" },
      { id: 2, title: "Second Post", content: "More text", image: "/img2.jpg" },
    ];

    mockedAxios.get.mockResolvedValueOnce({ data: mockData });

    const result = await fetchPosts();

    expect(mockedAxios.get).toHaveBeenCalledWith("/api/posts");
    expect(result).toEqual({ posts: mockData });
  });

  it("should handle already wrapped API response", async () => {
    const mockData = { posts: [{ id: 1, title: "Wrapped Post" }] };

    mockedAxios.get.mockResolvedValueOnce({ data: mockData });

    const result = await fetchPosts();

    expect(result).toEqual(mockData);
  });

  it("should throw an error if request fails", async () => {
    mockedAxios.get.mockRejectedValueOnce(new Error("Network Error"));

    await expect(fetchPosts()).rejects.toThrow("Network Error");
  });
});
