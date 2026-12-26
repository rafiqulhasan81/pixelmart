
"use client";

import { useState } from "react";

// Parent Component থেকে আসা prop-এর Type
type ProductTestFormProps = {
  onProductCreated: () => void;
};

export default function ProductTestForm({
  onProductCreated,
}: ProductTestFormProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await fetch(`process.env.NEXT_PUBLIC_API_URL/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          category,
          price: Number(price),
          description,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Product creation failed");
      }

      setMessage("Product created successfully!");

      // Parent Component-কে জানানো হচ্ছে যে Product তৈরি হয়েছে
      onProductCreated();

      // Form খালি করা
      setName("");
      setCategory("");
      setPrice("");
      setDescription("");
    } catch (error) {
      console.error(error);

      setMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  };

  return (
    <div className="mx-auto my-12 max-w-xl rounded-xl border border-border bg-card p-6 shadow-sm">
      <h1 className="mb-6 text-2xl font-bold">
        Create Test Product
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium">
            Product Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter product name"
            required
            className="w-full rounded-lg border border-border p-3"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Category
          </label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Example: UI Kits"
            required
            className="w-full rounded-lg border border-border p-3"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Price ($)
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Enter price"
            required
            className="w-full rounded-lg border border-border p-3"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your product"
            required
            rows={4}
            className="w-full rounded-lg border border-border p-3"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-primary px-5 py-3 font-semibold text-white hover:opacity-90"
        >
          Save Product
        </button>
      </form>

      {message && (
        <p className="mt-4 text-sm font-medium" role="status">
          {message}
        </p>
      )}
    </div>
  );
}
