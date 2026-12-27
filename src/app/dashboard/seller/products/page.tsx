
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

type Product = {
  _id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  imageUrl?: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  originalFileName?: string;
  fileSize?: number;
};

type EditForm = {
  title: string;
  description: string;
  price: string;
  category: string;
  imageUrl: string;
};

export default function MyProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [editForm, setEditForm] = useState<EditForm>({
    title: "",
    description: "",
    price: "",
    category: "",
    imageUrl: "",
  });

  const [selectedFiles, setSelectedFiles] = useState<
    Record<string, File | null>
  >({});

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
const {data:sessiondata}= await authClient.getSession();

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/products/my-products`,
        {
          method: "GET",
          credentials: "include",
          headers : {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${sessiondata?.session.token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load products.");
      }

      setProducts(Array.isArray(data.products) ? data.products : []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Open Edit Form
  const handleEditClick = (product: Product) => {
    setEditingId(product._id);

    setEditForm({
      title: product.title,
      description: product.description,
      price: String(product.price),
      category: product.category,
      imageUrl: product.imageUrl || "",
    });

    setError("");
    setSuccess("");
  };

  // Cancel Edit
  const handleCancelEdit = () => {
    setEditingId(null);

    setEditForm({
      title: "",
      description: "",
      price: "",
      category: "",
      imageUrl: "",
    });
  };

  // Update Form Values
  const handleEditChange = (
    field: keyof EditForm,
    value: string
  ) => {
    setEditForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // Save Updated Product
  const handleUpdateProduct = async (productId: string) => {
    const numericPrice = Number(editForm.price);

    if (
      !editForm.title.trim() ||
      !editForm.description.trim() ||
      !editForm.category.trim()
    ) {
      setError("Title, description and category are required.");
      return;
    }

    if (
      !editForm.price.trim() ||
      !Number.isFinite(numericPrice) ||
      numericPrice <= 0
    ) {
      setError("Please enter a valid price greater than zero.");
      return;
    }

    try {
      setUpdatingId(productId);
      setError("");
      setSuccess("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/products/${productId}`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: editForm.title.trim(),
            description: editForm.description.trim(),
            price: numericPrice,
            category: editForm.category.trim(),
            imageUrl: editForm.imageUrl.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Product update failed.");
      }

      setSuccess(
        "Product updated successfully. It is now waiting for Admin approval."
      );

      setEditingId(null);

      await fetchProducts();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update this product."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Select Digital File
  const handleFileChange = (productId: string, file: File | null) => {
    setError("");
    setSuccess("");

    if (!file) {
      setSelectedFiles((previous) => ({
        ...previous,
        [productId]: null,
      }));
      return;
    }

    const allowedExtensions = [".pdf", ".zip", ".docx", ".psd"];

    const extension = file.name
      .slice(file.name.lastIndexOf("."))
      .toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      setError("Only PDF, ZIP, DOCX and PSD files are allowed.");
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      setError("File size cannot exceed 50 MB.");
      return;
    }

    setSelectedFiles((previous) => ({
      ...previous,
      [productId]: file,
    }));
  };

  // Upload or Replace Digital File
  const handleUpload = async (productId: string) => {
    const file = selectedFiles[productId];

    if (!file) {
      setError("Please select a file first.");
      return;
    }

    try {
      setUploadingId(productId);
      setError("");
      setSuccess("");

      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/products/${productId}/upload-file`,
        {
          method: "POST",
          credentials: "include",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "File upload failed.");
      }

      setSuccess(
        `File uploaded successfully for ${
          products.find((p) => p._id === productId)?.title || "your product"
        }.`
      );

      setSelectedFiles((previous) => ({
        ...previous,
        [productId]: null,
      }));

      await fetchProducts();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to upload this file."
      );
    } finally {
      setUploadingId(null);
    }
  };

  // Delete Product
  const handleDelete = async (productId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(productId);
      setError("");
      setSuccess("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/products/${productId}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Product deletion failed.");
      }

      setProducts((previousProducts) =>
        previousProducts.filter((product) => product._id !== productId)
      );

      setSuccess("Product deleted successfully.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete this product."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const getStatusStyle = (status: Product["status"]) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-amber-100 text-amber-700";
    }
  };

  const formatFileSize = (bytes: number) => {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  if (loading) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <p className="text-slate-600">Loading your products...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              My Products
            </h1>

            <p className="mt-2 text-slate-600">
              Manage your digital products and upload their downloadable files.
            </p>
          </div>

          <Link
            href="/dashboard/seller/products/add"
            className="inline-flex items-center justify-center rounded-xl bg-indigo-700 px-5 py-3 font-semibold text-white transition hover:bg-indigo-800"
          >
            + Add New Product
          </Link>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 rounded-lg bg-green-50 p-4 text-sm text-green-700">
            {success}
          </div>
        )}

        {products.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">
              No Products Yet
            </h2>

            <p className="mt-3 text-slate-600">
              You have not added any digital products yet.
            </p>

            <Link
              href="/dashboard/seller/products/add"
              className="mt-6 inline-block rounded-xl bg-indigo-700 px-6 py-3 font-semibold text-white hover:bg-indigo-800"
            >
              Add Your First Product
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {products.map((product) => (
              <div
                key={product._id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row">
                  <div className="min-w-0">
                    <h2 className="text-lg font-bold text-slate-900">
                      {product.title}
                    </h2>

                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-slate-500">
                        Product ID:
                      </span>

                      <code className="break-all rounded-md bg-slate-100 px-2 py-1 text-xs text-indigo-700">
                        {product._id}
                      </code>
                    </div>

                    <p className="mt-2 max-w-2xl truncate text-sm text-slate-500">
                      {product.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-600">
                      <span>{product.category}</span>

                      <span className="font-semibold text-slate-900">
                        ${Number(product.price).toFixed(2)}
                      </span>

                      <span>
                        {new Date(product.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-start gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(product.status)}`}
                    >
                      {product.status}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleEditClick(product)}
                      disabled={updatingId !== null || deletingId !== null}
                      className="font-semibold text-indigo-700 hover:text-indigo-900 disabled:opacity-50"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(product._id)}
                      disabled={deletingId === product._id || updatingId !== null}
                      className="font-semibold text-red-600 hover:text-red-800 disabled:opacity-50"
                    >
                      {deletingId === product._id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>

                {/* Edit Product Form */}
                {editingId === product._id && (
                  <div className="mt-6 rounded-xl border border-indigo-200 bg-indigo-50/50 p-5">
                    <h3 className="mb-5 text-lg font-bold text-slate-900">
                      Edit Product
                    </h3>

                    <div className="space-y-4">
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                          Product Title
                        </label>

                        <input
                          type="text"
                          value={editForm.title}
                          onChange={(event) =>
                            handleEditChange("title", event.target.value)
                          }
                          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
                          placeholder="Enter product title"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                          Description
                        </label>

                        <textarea
                          rows={4}
                          value={editForm.description}
                          onChange={(event) =>
                            handleEditChange("description", event.target.value)
                          }
                          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
                          placeholder="Describe your product"
                        />
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Price (USD)
                          </label>

                          <input
                            type="number"
                            min="0.01"
                            step="0.01"
                            value={editForm.price}
                            onChange={(event) =>
                              handleEditChange("price", event.target.value)
                            }
                            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
                            placeholder="Enter price"
                          />
                        </div>

                        <div>
                          <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Category
                          </label>

                          <input
                            type="text"
                            value={editForm.category}
                            onChange={(event) =>
                              handleEditChange("category", event.target.value)
                            }
                            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
                            placeholder="Enter category"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                          Cover Image URL
                        </label>

                        <input
                          type="url"
                          value={editForm.imageUrl}
                          onChange={(event) =>
                            handleEditChange("imageUrl", event.target.value)
                          }
                          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
                          placeholder="https://example.com/image.jpg"
                        />
                      </div>
                    </div>

                    <div className="mt-5 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
                      Saving changes will send this product to Admin for approval again.
                    </div>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => handleUpdateProduct(product._id)}
                        disabled={updatingId === product._id}
                        className="rounded-lg bg-indigo-700 px-5 py-2.5 font-semibold text-white hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {updatingId === product._id
                          ? "Saving..."
                          : "Save Changes"}
                      </button>

                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        disabled={updatingId === product._id}
                        className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {/* Digital Product File */}
                <div className="mt-5 border-t border-slate-100 pt-5">
                  <h3 className="font-semibold text-slate-900">
                    Digital Product File
                  </h3>

                  {product.originalFileName ? (
                    <p className="mt-2 text-sm text-green-700">
                      Uploaded: {product.originalFileName}
                      {product.fileSize
                        ? ` (${formatFileSize(product.fileSize)})`
                        : ""}
                    </p>
                  ) : (
                    <p className="mt-2 text-sm text-amber-700">
                      No digital file uploaded yet.
                    </p>
                  )}

                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <input
                      type="file"
                      accept=".pdf,.zip,.docx,.psd"
                      onChange={(event) =>
                        handleFileChange(
                          product._id,
                          event.target.files?.[0] || null
                        )
                      }
                      className="block w-full max-w-md rounded-lg border border-slate-300 bg-white p-2 text-sm text-slate-700 file:mr-3 file:rounded-md file:border-0 file:bg-indigo-50 file:px-3 file:py-2 file:font-semibold file:text-indigo-700"
                    />

                    <button
                      type="button"
                      onClick={() => handleUpload(product._id)}
                      disabled={
                        !selectedFiles[product._id] ||
                        uploadingId === product._id
                      }
                      className="rounded-lg bg-indigo-700 px-5 py-2.5 font-semibold text-white transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {uploadingId === product._id
                        ? "Uploading..."
                        : product.originalFileName
                          ? "Replace File"
                          : "Upload File"}
                    </button>
                  </div>

                  <p className="mt-2 text-xs text-slate-500">
                    Accepted formats: PDF, ZIP, DOCX, PSD. Maximum size: 50 MB.
                    Replacing a file sends the product for Admin approval again.
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
