import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { products } from "@/data/products";

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fakeBaseQuery(),
  tagTypes: ["Products"],
  endpoints: (builder) => ({
    getProducts: builder.query({
      queryFn: async () => ({ data: products }),
      providesTags: ["Products"]
    }),
    getProductBySlug: builder.query({
      queryFn: async ({ slug }) => {
        const product = products.find((item) => item.slug === slug);
        return product ? { data: product } : { error: { status: 404, data: "Product not found" } };
      },
      providesTags: ["Products"]
    })
  })
});
export const { useGetProductsQuery, useGetProductBySlugQuery } = productsApi;
