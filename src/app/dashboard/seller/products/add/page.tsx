
"use client";

import { useState } from "react";

const categories = [
  "Templates",
  "Graphics",
  "UI Kits",
  "Fonts",
  "E-books",
  "Software",
  "Other",
];

const parseList = (value: string) =>
  value
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);

export default function AddProductPage() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [fullDescription, setFullDescription] = useState("");

  const [imageUrl, setImageUrl] = useState("");
  const [previewImagesText, setPreviewImagesText] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");

  const [price, setPrice] = useState("");
  const [discountPrice, setDiscountPrice] = useState("");

  const [featuresText, setFeaturesText] = useState("");
  const [tagsText, setTagsText] = useState("");

  const [digitalFile, setDigitalFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Preview Image URLs
  const previewImageUrls = parseList(previewImagesText);

  const handleFileChange = (file: File | null) => {
    setError("");

    if (!file) {
      setDigitalFile(null);
      return;
    }

    const allowedExtensions = [".pdf", ".zip", ".docx", ".psd"];

    const extension = file.name
      .slice(file.name.lastIndexOf("."))
      .toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      setError("Only PDF, ZIP, DOCX and PSD files are allowed.");
      setDigitalFile(null);
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      setError("Digital file size cannot exceed 50 MB.");
      setDigitalFile(null);
      return;
    }

    setDigitalFile(file);
  };

  const resetForm = () => {
    setTitle("");
    setCategory("");
    setShortDescription("");
    setFullDescription("");
    setImageUrl("");
    setPreviewImagesText("");
    setPreviewUrl("");
    setPrice("");
    setDiscountPrice("");
    setFeaturesText("");
    setTagsText("");
    setDigitalFile(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setMessage("");
    setError("");

    const numericPrice = Number(price);

    const numericDiscountPrice =
      discountPrice.trim() === ""
        ? null
        : Number(discountPrice);

    if (
      !title.trim() ||
      !category ||
      !shortDescription.trim() ||
      !fullDescription.trim() ||
      !price.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setError("Please enter a valid regular price.");
      return;
    }

    if (
      numericDiscountPrice !== null &&
      (
        !Number.isFinite(numericDiscountPrice) ||
        numericDiscountPrice < 0 ||
        numericDiscountPrice > numericPrice
      )
    ) {
      setError(
        "Discount price must be valid and cannot exceed the regular price."
      );
      return;
    }

    if (!digitalFile) {
      setError("Please select your digital product file.");
      return;
    }

    try {
      setLoading(true);

      const previewImages = parseList(previewImagesText);
      const features = parseList(featuresText);
      const tags = parseList(tagsText);

      const productPayload = {
        title: title.trim(),
        category,
        description: fullDescription.trim(),
        shortDescription: shortDescription.trim(),
        fullDescription: fullDescription.trim(),
        imageUrl: imageUrl.trim(),
        previewImages,
        previewUrl: previewUrl.trim(),
        price: numericPrice,
        discountPrice: numericDiscountPrice,
        features,
        tags,
        fileType: digitalFile.name
          .split(".")
          .pop()
          ?.toLowerCase() || "",
        fileSize: digitalFile.size,
      };

      // Step 1: Create Product
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/products`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(productPayload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Product creation failed.");
      }

      const productId = data.product?._id;

      if (!productId) {
        throw new Error(
          "Product was created, but its ID was not returned. Please check My Products."
        );
      }

      // Step 2: Upload Digital Product File
      const formData = new FormData();
      formData.append("file", digitalFile);

      const uploadResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/products/${productId}/upload-file`,
        {
          method: "POST",
          credentials: "include",
          body: formData,
        }
      );

      const uploadData = await uploadResponse.json();

      if (!uploadResponse.ok) {
        throw new Error(
          `Product created, but file upload failed: ${
            uploadData.message || "Please upload the file from My Products."
          }`
        );
      }

      setMessage(
        "Product and digital file submitted successfully! Your product is now pending Admin approval."
      );

      resetForm();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <span className="inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
            Seller Dashboard
          </span>

          <h1 className="mt-4 text-3xl font-bold text-slate-900">
            Add New Product
          </h1>

          <p className="mt-3 text-slate-600">
            Add your digital product details, images, pricing and downloadable file.
            Your product will become publicly available after Admin approval.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Basic Information */}
            <div className="border-b border-slate-200 pb-3">
              <h2 className="text-lg font-bold text-slate-900">
                1. Basic Information
              </h2>
            </div>

            <div>
              <label htmlFor="title" className="mb-2 block text-sm font-semibold text-slate-700">
                Product Name *
              </label>

              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Example: Modern Portfolio Template"
                maxLength={150}
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label htmlFor="category" className="mb-2 block text-sm font-semibold text-slate-700">
                Category *
              </label>

              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="">Select a category</option>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <p className="mt-2 text-xs text-slate-500">
                These are currently predefined categories. Admin-managed active categories will be connected in a later step.
              </p>
            </div>

            <div>
              <label htmlFor="shortDescription" className="mb-2 block text-sm font-semibold text-slate-700">
                Short Description *
              </label>

              <textarea
                id="shortDescription"
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                rows={2}
                maxLength={250}
                required
                placeholder="Write a short summary for product cards..."
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label htmlFor="fullDescription" className="mb-2 block text-sm font-semibold text-slate-700">
                Full Description *
              </label>

              <textarea
                id="fullDescription"
                value={fullDescription}
                onChange={(e) => setFullDescription(e.target.value)}
                rows={6}
                maxLength={5000}
                required
                placeholder="Describe your product in detail..."
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Images */}
            <div className="border-b border-slate-200 pb-3 pt-4">
              <h2 className="text-lg font-bold text-slate-900">
                2. Product Images & Preview
              </h2>
            </div>

            {/* Cover Image */}
            <div>
              <label htmlFor="imageUrl" className="mb-2 block text-sm font-semibold text-slate-700">
                Cover / Thumbnail Image URL
              </label>

              <input
                id="imageUrl"
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://example.com/cover.jpg"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
              />

              {imageUrl.trim() && (
                <div className="mt-4">
                  <p className="mb-2 text-sm font-semibold text-slate-700">
                    Cover Image Preview
                  </p>

                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2">
                    <img
                      key={imageUrl}
                      src={imageUrl.trim()}
                      alt="Product cover preview"
                      className="max-h-72 w-full rounded-lg object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        const message =
                          e.currentTarget.nextElementSibling as HTMLElement | null;
                        if (message) message.style.display = "block";
                      }}
                      onLoad={(e) => {
                        const message =
                          e.currentTarget.nextElementSibling as HTMLElement | null;
                        if (message) message.style.display = "none";
                      }}
                    />

                    <p className="hidden p-4 text-center text-sm text-red-600">
                      Image could not be loaded. Please check the URL.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Preview Images */}
            <div>
              <label htmlFor="previewImages" className="mb-2 block text-sm font-semibold text-slate-700">
                Preview Image URLs
              </label>

              <textarea
                id="previewImages"
                value={previewImagesText}
                onChange={(e) => setPreviewImagesText(e.target.value)}
                rows={3}
                placeholder={"Enter image URLs separated by commas or new lines"}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
              />

              <p className="mt-2 text-xs text-slate-500">
                You can add multiple image URLs, separated by commas or new lines.
              </p>

              {previewImageUrls.length > 0 && (
                <div className="mt-4">
                  <p className="mb-3 text-sm font-semibold text-slate-700">
                    Preview Gallery ({previewImageUrls.length} images)
                  </p>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {previewImageUrls.map((url, index) => (
                      <div
                        key={`${url}-${index}`}
                        className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2"
                      >
                        <img
                          src={url}
                          alt={`Product preview ${index + 1}`}
                          className="h-32 w-full rounded-lg object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                            const message =
                              e.currentTarget.nextElementSibling as HTMLElement | null;
                            if (message) message.style.display = "flex";
                          }}
                          onLoad={(e) => {
                            const message =
                              e.currentTarget.nextElementSibling as HTMLElement | null;
                            if (message) message.style.display = "none";
                          }}
                        />

                        <div className="hidden h-32 items-center justify-center rounded-lg bg-red-50 p-2 text-center text-xs text-red-600">
                          Image could not be loaded.
                        </div>

                        <p className="mt-2 truncate text-xs text-slate-500">
                          Image {index + 1}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              <label htmlFor="previewUrl" className="mb-2 block text-sm font-semibold text-slate-700">
                Live Demo / Preview URL
              </label>

              <input
                id="previewUrl"
                type="url"
                value={previewUrl}
                onChange={(e) => setPreviewUrl(e.target.value)}
                placeholder="https://example.com/live-demo"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Pricing */}
            <div className="border-b border-slate-200 pb-3 pt-4">
              <h2 className="text-lg font-bold text-slate-900">
                3. Product Pricing
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label htmlFor="price" className="mb-2 block text-sm font-semibold text-slate-700">
                  Regular Price (USD) *
                </label>

                <input
                  id="price"
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="19.99"
                  min="0.01"
                  step="0.01"
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label htmlFor="discountPrice" className="mb-2 block text-sm font-semibold text-slate-700">
                  Discount Price (USD)
                </label>

                <input
                  id="discountPrice"
                  type="number"
                  value={discountPrice}
                  onChange={(e) => setDiscountPrice(e.target.value)}
                  placeholder="Optional"
                  min="0"
                  step="0.01"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                />

                <p className="mt-2 text-xs text-slate-500">
                  Leave empty if you do not offer a discount.
                </p>
              </div>
            </div>

            {/* Features and Tags */}
            <div className="border-b border-slate-200 pb-3 pt-4">
              <h2 className="text-lg font-bold text-slate-900">
                4. Features & Tags
              </h2>
            </div>

            <div>
              <label htmlFor="features" className="mb-2 block text-sm font-semibold text-slate-700">
                Product Features
              </label>

              <textarea
                id="features"
                value={featuresText}
                onChange={(e) => setFeaturesText(e.target.value)}
                rows={3}
                placeholder={"Example:\nFully responsive\nEasy to customize\nDocumentation included"}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
              />

              <p className="mt-2 text-xs text-slate-500">
                Separate each feature with a comma or new line.
              </p>
            </div>

            <div>
              <label htmlFor="tags" className="mb-2 block text-sm font-semibold text-slate-700">
                Product Tags
              </label>

              <input
                id="tags"
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder="portfolio, website, responsive, modern"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
              />

              <p className="mt-2 text-xs text-slate-500">
                Separate tags with commas.
              </p>
            </div>

            {/* Digital File */}
            <div className="border-b border-slate-200 pb-3 pt-4">
              <h2 className="text-lg font-bold text-slate-900">
                5. Digital Product File
              </h2>
            </div>

            <div>
              <label htmlFor="digitalFile" className="mb-2 block text-sm font-semibold text-slate-700">
                Downloadable Product File *
              </label>

              <input
                id="digitalFile"
                type="file"
                accept=".pdf,.zip,.docx,.psd"
                required
                onChange={(e) =>
                  handleFileChange(e.target.files?.[0] || null)
                }
                className="block w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-700 file:mr-3 file:rounded-md file:border-0 file:bg-indigo-50 file:px-3 file:py-2 file:font-semibold file:text-indigo-700"
              />

              {digitalFile && (
                <p className="mt-3 text-sm text-green-700">
                  Selected: {digitalFile.name} (
                  {(digitalFile.size / (1024 * 1024)).toFixed(2)} MB)
                </p>
              )}

              <p className="mt-2 text-xs text-slate-500">
                Accepted formats: PDF, ZIP, DOCX, PSD. Maximum size: 50 MB.
              </p>
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
                {error}
              </div>
            )}

            {message && (
              <div className="rounded-lg bg-green-50 p-4 text-sm text-green-700">
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-indigo-700 px-6 py-3.5 font-semibold text-white transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Submitting Product..." : "Submit Product"}
            </button>

            <p className="text-center text-xs text-slate-500">
              Your product will remain pending until approved by an Admin.
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}
