
"use client";

import { useEffect, useRef, useState } from "react";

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

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const allowedImageTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

export default function AddProductPage() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [fullDescription, setFullDescription] = useState("");

  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [previewImages, setPreviewImages] = useState<File[]>([]);

  const [coverPreviewUrl, setCoverPreviewUrl] = useState("");
  const [previewImageUrls, setPreviewImageUrls] = useState<string[]>([]);

  const [previewUrl, setPreviewUrl] = useState("");

  const [price, setPrice] = useState("");
  const [discountPrice, setDiscountPrice] = useState("");

  const [featuresText, setFeaturesText] = useState("");
  const [tagsText, setTagsText] = useState("");

  const [digitalFile, setDigitalFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const coverInputRef = useRef<HTMLInputElement>(null);
  const previewInputRef = useRef<HTMLInputElement>(null);
  const digitalFileInputRef = useRef<HTMLInputElement>(null);

  // Create temporary Cover Image URL
  useEffect(() => {
    if (!coverImage) {
      setCoverPreviewUrl("");
      return;
    }

    const url = URL.createObjectURL(coverImage);

    setCoverPreviewUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [coverImage]);

  // Create temporary Preview Image URLs
  useEffect(() => {
    const urls = previewImages.map((file) =>
      URL.createObjectURL(file)
    );

    setPreviewImageUrls(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewImages]);

  // Validate Image File
  const validateImage = (file: File) => {
    if (!allowedImageTypes.includes(file.type)) {
      return "Only JPG, JPEG, PNG and WebP images are allowed.";
    }

    if (file.size > MAX_IMAGE_SIZE) {
      return "Each image size cannot exceed 5 MB.";
    }

    if (file.size <= 0) {
      return "Empty image files are not allowed.";
    }

    return "";
  };

  // Handle Cover Image
  const handleCoverImageChange = (file: File | null) => {
    setError("");

    if (!file) {
      setCoverImage(null);
      return;
    }

    const validationError = validateImage(file);

    if (validationError) {
      setCoverImage(null);
      setError(validationError);

      if (coverInputRef.current) {
        coverInputRef.current.value = "";
      }

      return;
    }

    setCoverImage(file);
  };

  // Handle Preview Images
  const handlePreviewImagesChange = (files: FileList | null) => {
    setError("");

    if (!files) return;

    const selectedFiles = Array.from(files);

    if (selectedFiles.length > 5) {
      setError("You can select a maximum of 5 preview images.");

      if (previewInputRef.current) {
        previewInputRef.current.value = "";
      }

      return;
    }

    for (const file of selectedFiles) {
      const validationError = validateImage(file);

      if (validationError) {
        setError(validationError);

        if (previewInputRef.current) {
          previewInputRef.current.value = "";
        }

        return;
      }
    }

    setPreviewImages(selectedFiles);
  };

  // Remove Preview Image
  const removePreviewImage = (index: number) => {
    setPreviewImages((previous) =>
      previous.filter((_, i) => i !== index)
    );
  };

  // Handle Digital File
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

      if (digitalFileInputRef.current) {
        digitalFileInputRef.current.value = "";
      }

      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      setError("Digital file size cannot exceed 50 MB.");
      setDigitalFile(null);

      if (digitalFileInputRef.current) {
        digitalFileInputRef.current.value = "";
      }

      return;
    }

    if (file.size <= 0) {
      setError("Empty digital files are not allowed.");
      setDigitalFile(null);

      if (digitalFileInputRef.current) {
        digitalFileInputRef.current.value = "";
      }

      return;
    }

    setDigitalFile(file);
  };

  // Reset Form
  const resetForm = () => {
    setTitle("");
    setCategory("");
    setShortDescription("");
    setFullDescription("");

    setCoverImage(null);
    setPreviewImages([]);

    setPreviewUrl("");
    setPrice("");
    setDiscountPrice("");

    setFeaturesText("");
    setTagsText("");

    setDigitalFile(null);

    if (coverInputRef.current) {
      coverInputRef.current.value = "";
    }

    if (previewInputRef.current) {
      previewInputRef.current.value = "";
    }

    if (digitalFileInputRef.current) {
      digitalFileInputRef.current.value = "";
    }
  };

  // Submit Product
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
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

    if (!coverImage) {
      setError("Please select a product cover image.");
      return;
    }

    if (!digitalFile) {
      setError("Please select your digital product file.");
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

    try {
      setLoading(true);

      const features = parseList(featuresText);
      const tags = parseList(tagsText);

      const productPayload = {
        title: title.trim(),
        category,
        description: fullDescription.trim(),
        shortDescription: shortDescription.trim(),
        fullDescription: fullDescription.trim(),

        imageUrl: "",
        previewImages: [],

        previewUrl: previewUrl.trim(),
        price: numericPrice,
        discountPrice: numericDiscountPrice,
        features,
        tags,

        fileType:
          digitalFile.name.split(".").pop()?.toLowerCase() || "",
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

      // Step 2: Upload Cover and Preview Images
      const imageFormData = new FormData();

      imageFormData.append("images", coverImage);

      previewImages.forEach((file) => {
        imageFormData.append("images", file);
      });

      const imageResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/products/${productId}/upload-images`,
        {
          method: "POST",
          credentials: "include",
          body: imageFormData,
        }
      );

      const imageData = await imageResponse.json();

      if (!imageResponse.ok) {
        throw new Error(
          `Product created, but image upload failed: ${
            imageData.message || "Please check your product images."
          }`
        );
      }

      // Step 3: Upload Digital Product File
      const fileFormData = new FormData();

      fileFormData.append("file", digitalFile);

      const uploadResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/products/${productId}/upload-file`,
        {
          method: "POST",
          credentials: "include",
          body: fileFormData,
        }
      );

      const uploadData = await uploadResponse.json();

      if (!uploadResponse.ok) {
        throw new Error(
          `Product and images were saved, but file upload failed: ${
            uploadData.message || "Please upload the file from My Products."
          }`
        );
      }

      setMessage(
        "Product, images and digital file submitted successfully! Your product is now pending Admin approval."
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

            {/* Product Images */}
            <div className="border-b border-slate-200 pb-3 pt-4">
              <h2 className="text-lg font-bold text-slate-900">
                2. Product Images & Preview
              </h2>
            </div>

            {/* Cover Image */}
            <div>
              <label htmlFor="coverImage" className="mb-2 block text-sm font-semibold text-slate-700">
                Cover / Thumbnail Image *
              </label>

              <input
                ref={coverInputRef}
                id="coverImage"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                required
                onChange={(e) =>
                  handleCoverImageChange(e.target.files?.[0] || null)
                }
                className="block w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-700 file:mr-3 file:rounded-md file:border-0 file:bg-indigo-50 file:px-3 file:py-2 file:font-semibold file:text-indigo-700"
              />

              <p className="mt-2 text-xs text-slate-500">
                Accepted formats: JPG, JPEG, PNG, WebP. Maximum size: 5 MB.
              </p>

              {coverPreviewUrl && (
                <div className="mt-4">
                  <p className="mb-2 text-sm font-semibold text-slate-700">
                    Cover Image Preview
                  </p>

                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2">
                    <img
                      src={coverPreviewUrl}
                      alt="Product cover preview"
                      className="max-h-72 w-full rounded-lg object-contain"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Preview Images */}
            <div>
              <label htmlFor="previewImages" className="mb-2 block text-sm font-semibold text-slate-700">
                Additional Preview Images
              </label>

              <input
                ref={previewInputRef}
                id="previewImages"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                onChange={(e) =>
                  handlePreviewImagesChange(e.target.files)
                }
                className="block w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-700 file:mr-3 file:rounded-md file:border-0 file:bg-indigo-50 file:px-3 file:py-2 file:font-semibold file:text-indigo-700"
              />

              <p className="mt-2 text-xs text-slate-500">
                Select up to 5 additional images. Each image must be 5 MB or smaller.
              </p>

              {previewImages.length > 0 && (
                <div className="mt-4">
                  <p className="mb-3 text-sm font-semibold text-slate-700">
                    Preview Gallery ({previewImages.length} images)
                  </p>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {previewImages.map((file, index) => (
                      <div
                        key={`${file.name}-${index}`}
                        className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2"
                      >
                        {previewImageUrls[index] ? (
                          <img
                            src={previewImageUrls[index]}
                            alt={`Product preview ${index + 1}`}
                            className="h-32 w-full rounded-lg object-cover"
                          />
                        ) : (
                          <div className="flex h-32 w-full items-center justify-center rounded-lg bg-slate-100 text-sm text-slate-400">
                            Loading preview...
                          </div>
                        )}

                        <p className="mt-2 truncate text-xs text-slate-500">
                          {file.name}
                        </p>

                        <button
                          type="button"
                          onClick={() => removePreviewImage(index)}
                          className="mt-2 w-full rounded-lg bg-red-50 px-2 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100"
                        >
                          Remove Image
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Live Preview URL */}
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
                ref={digitalFileInputRef}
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

            {/* Messages */}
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

            {/* Submit */}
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
