import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DUMMY_JSON_PRODUCTS_URL } from "./constants";
import { fetchStoreProducts } from "./fetchProducts";

describe("fetchStoreProducts", () => {
  const fetchMock = vi.fn();
  const imageUrl = "https://img";

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    fetchMock.mockReset();
    vi.unstubAllGlobals();
  });

  it("returns transformed products when fetch succeeds", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        products: [
          {
            id: 1,
            title: "T",
            description: "D",
            price: 10,
            rating: 5,
            stock: 1,
            thumbnail: "",
            images: [imageUrl],
            reviews: []
          }
        ]
      })
    });

    const result = await fetchStoreProducts();
    expect(result.hasError).toBe(false);
    expect(result.products).toHaveLength(1);
    expect(result.products[0]).toMatchObject({
      id: 1,
      title: "T",
      priceLabel: "$10.00",
      imageUrl: imageUrl
    });
    expect(fetchMock).toHaveBeenCalledWith(
      DUMMY_JSON_PRODUCTS_URL,
      expect.objectContaining({
        headers: { Accept: "application/json" },
        signal: expect.any(AbortSignal)
      })
    );
  });

  it("returns hasError when response is not ok", async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: 503,
      json: async () => ({})
    });

    const result = await fetchStoreProducts();
    expect(result).toEqual({ products: [], hasError: true });
  });

  it("treats invalid JSON body as empty products (parseJson swallows parse errors)", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => {
        throw new SyntaxError("bad json");
      }
    });

    const result = await fetchStoreProducts();
    expect(result.hasError).toBe(false);
    expect(result.products).toEqual([]);
  });

  it("treats missing products array as empty list without error", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({})
    });

    const result = await fetchStoreProducts();
    expect(result.hasError).toBe(false);
    expect(result.products).toEqual([]);
  });

  it("returns hasError when fetch rejects", async () => {
    fetchMock.mockRejectedValue(new Error("offline"));

    const result = await fetchStoreProducts();
    expect(result).toEqual({ products: [], hasError: true });
  });
});
