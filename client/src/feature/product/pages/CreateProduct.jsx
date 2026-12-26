import React, { useState, useEffect } from "react";
import { useProduct } from "../hook/useProduct";
import { useNavigate } from "react-router"

const CreateProduct = () => {

    const { handleCreateProduct } = useProduct();

    const navigate = useNavigate()

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priceAmount, setPriceAmount] = useState("");
    const [priceCurrency, setPriceCurrency] = useState("INR");
    const [images, setImages] = useState([]);
    const [previews, setPreviews] = useState([]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Generate image previews
    useEffect(() => {
        const urls = images.map((image) =>
            URL.createObjectURL(image)
        );

        setPreviews(urls);

        return () => {
            urls.forEach((url) => URL.revokeObjectURL(url));
        };
    }, [images]);

    // Handle image selection
    const handleImages = (e) => {

        const selectedImages = Array.from(e.target.files);

        setError("");
        setSuccess("");

        if (images.length + selectedImages.length > 7) {
            setError("You can upload a maximum of 7 images.");
            e.target.value = "";
            return;
        }

        const validImages = selectedImages.filter((file) =>
            file.type.startsWith("image/")
        );

        if (validImages.length !== selectedImages.length) {
            setError("Please select image files only.");
            e.target.value = "";
            return;
        }

        setImages((prev) => [...prev, ...validImages]);

        e.target.value = "";
    };

    // Remove selected image
    const removeImage = (index) => {
        setImages((prev) =>
            prev.filter((_, i) => i !== index)
        );
        setError("");
    };

    // Create product
    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");

        if (images.length === 0) {
            setError("Please upload at least one product image.");
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();

            formData.append("title", title);
            formData.append("description", description);
            formData.append("priceAmount", priceAmount);
            formData.append("priceCurrency", priceCurrency);

            images.forEach((image) => {
                formData.append("images", image);
            });

            const product = await handleCreateProduct(formData);

            console.log(product);

            setSuccess("Product added successfully!");

            // Reset form
            setTitle("");
            setDescription("");
            setPriceAmount("");
            setPriceCurrency("INR");
            setImages([]);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to create product."
            );

        } finally {
            setLoading(false);
            await navigate("/seller/dashboard")
        }
    };

    const inputStyle = `
        w-full rounded-xl border border-zinc-700
        bg-zinc-900 px-4 py-3 text-white
        placeholder:text-zinc-500 outline-none
        transition duration-200
        focus:border-yellow-400 focus:ring-1
        focus:ring-yellow-400
    `;

    return (
        <div className="min-h-screen bg-black text-white">

            {/* Navbar */}
            <header className="border-b border-yellow-500/20 bg-zinc-950">

                <div className="mx-auto flex max-w-4xl
                    items-center justify-between px-5 py-5">

                    <h1 className="text-2xl font-bold
                        tracking-wider text-yellow-400">
                        Thread & Gold
                    </h1>

                    <span className="text-sm text-zinc-400">
                        Seller Studio
                    </span>

                </div>

            </header>

            {/* Main Container */}
            <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">

                <form
                    onSubmit={handleSubmit}
                    className="overflow-hidden rounded-3xl
                        border border-zinc-800 bg-zinc-950
                        shadow-2xl shadow-yellow-500/5"
                >

                    {/* Form Header */}
                    <div className="border-b border-zinc-800
                        bg-gradient-to-r from-zinc-900 to-black
                        p-6 sm:p-8">

                        <p className="mb-2 text-xs font-semibold
                            uppercase tracking-[0.3em] text-yellow-400">
                            Thread & Gold Collection
                        </p>

                        <h2 className="text-3xl font-bold sm:text-4xl">
                            Introduce New Product
                        </h2>

                        <p className="mt-3 text-sm text-zinc-400">
                            Add a new clothing item to your collection.
                        </p>

                    </div>

                    {/* Form Body */}
                    <div className="space-y-6 p-5 sm:p-8">

                        {/* Product Title */}
                        <div>
                            <label
                                htmlFor="title"
                                className="mb-2 block text-sm font-medium"
                            >
                                Product Title
                                <span className="text-yellow-400"> *</span>
                            </label>

                            <input
                                id="title"
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g. Premium Oversized T-Shirt"
                                className={inputStyle}
                                required
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label
                                htmlFor="description"
                                className="mb-2 block text-sm font-medium"
                            >
                                Product Description
                                <span className="text-yellow-400"> *</span>
                            </label>

                            <textarea
                                id="description"
                                rows={5}
                                value={description}
                                onChange={(e) =>
                                    setDescription(e.target.value)
                                }
                                placeholder="Describe the fabric, fit, colour, design and quality..."
                                className={`${inputStyle} resize-y`}
                                required
                            />
                        </div>

                        {/* Price and Currency */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                            <div>
                                <label
                                    htmlFor="priceAmount"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Price Amount
                                    <span className="text-yellow-400"> *</span>
                                </label>

                                <input
                                    id="priceAmount"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={priceAmount}
                                    onChange={(e) =>
                                        setPriceAmount(e.target.value)
                                    }
                                    placeholder="Enter price"
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="priceCurrency"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Currency
                                    <span className="text-yellow-400"> *</span>
                                </label>

                                <select
                                    id="priceCurrency"
                                    value={priceCurrency}
                                    onChange={(e) =>
                                        setPriceCurrency(e.target.value)
                                    }
                                    className={`${inputStyle} cursor-pointer`}
                                >
                                    <option value="INR">
                                        INR - Indian Rupee
                                    </option>

                                    <option value="US">
                                        US - US Dollar
                                    </option>

                                    <option value="JPY">
                                        JPY - Japanese Yen
                                    </option>
                                </select>
                            </div>

                        </div>

                        {/* Image Upload */}
                        <div>

                            <div className="mb-3 flex items-center
                                justify-between">

                                <label className="text-sm font-medium">
                                    Product Images
                                    <span className="text-yellow-400"> *</span>
                                </label>

                                <span className="rounded-full
                                    bg-yellow-400/10 px-3 py-1
                                    text-xs font-semibold text-yellow-400">
                                    {images.length}/7
                                </span>

                            </div>

                            {/* Upload Box */}
                            {images.length < 7 && (
                                <label className="flex cursor-pointer
                                    flex-col items-center justify-center
                                    rounded-2xl border-2 border-dashed
                                    border-zinc-700 bg-zinc-900/50
                                    px-4 py-10 text-center transition
                                    hover:border-yellow-400
                                    hover:bg-yellow-400/5">

                                    <svg
                                        className="mb-3 h-12 w-12 text-yellow-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M3 16l5-5 4 4 4-6 5 7M3 5h18v14H3z"
                                        />
                                        <circle cx="8" cy="8" r="1.5" />
                                    </svg>

                                    <span className="font-semibold text-yellow-400">
                                        Upload Product Images
                                    </span>

                                    <span className="mt-2 text-sm text-zinc-400">
                                        Click to select images
                                    </span>

                                    <span className="mt-1 text-xs text-zinc-500">
                                        Maximum 7 images allowed
                                    </span>

                                    <input
                                        type="file"
                                        accept="image/*"
                                        multiple
                                        onChange={handleImages}
                                        className="hidden"
                                    />

                                </label>
                            )}

                            {/* Image Previews */}
                            {previews.length > 0 && (
                                <div className="mt-5 grid grid-cols-2
                                    gap-3 sm:grid-cols-3 md:grid-cols-4">

                                    {previews.map((url, index) => (
                                        <div
                                            key={url}
                                            className="relative overflow-hidden
                                                rounded-xl border border-zinc-700"
                                        >

                                            <img
                                                src={url}
                                                alt={`Product ${index + 1}`}
                                                className="h-36 w-full object-cover"
                                            />

                                            <button
                                                type="button"
                                                onClick={() => removeImage(index)}
                                                className="absolute right-2 top-2
                                                    flex h-7 w-7 items-center
                                                    justify-center rounded-full
                                                    bg-black/80 text-white
                                                    hover:bg-red-600"
                                            >
                                                ×
                                            </button>

                                            {index === 0 && (
                                                <div className="absolute bottom-0
                                                    w-full bg-yellow-400
                                                    py-1 text-center text-xs
                                                    font-semibold text-black">
                                                    Cover Image
                                                </div>
                                            )}

                                        </div>
                                    ))}

                                </div>
                            )}

                        </div>

                        {/* Error Message */}
                        {error && (
                            <p className="rounded-lg bg-red-500/10
                                p-3 text-sm text-red-400">
                                {error}
                            </p>
                        )}

                        {/* Success Message */}
                        {success && (
                            <p className="rounded-lg bg-green-500/10
                                p-3 text-sm text-green-400">
                                {success}
                            </p>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-xl bg-yellow-400
                                px-6 py-4 text-lg font-bold text-black
                                transition duration-200 hover:bg-yellow-300
                                active:scale-[0.99]
                                disabled:cursor-not-allowed
                                disabled:opacity-50"
                        >
                            {loading
                                ? "Adding Product..."
                                : "＋ Add Product"}
                        </button>

                    </div>

                </form>

            </main>

        </div>
    );
};

export default CreateProduct;