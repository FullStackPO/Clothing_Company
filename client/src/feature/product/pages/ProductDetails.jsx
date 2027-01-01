import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { useSelector } from "react-redux";
import { useProduct } from "../hook/useProduct";

const ProductDetails = () => {
    const { productId } = useParams();
    const navigate = useNavigate();

    const { handleProductDetail } = useProduct();

    const { product } = useSelector((state) => state.product);

    const [selectedImage, setSelectedImage] = useState(0);
    const [loading, setLoading] = useState(true)

    useEffect(() => {
    const fetchProduct = async () => {
        try {
            setLoading(true);
            setSelectedImage(0);

            await handleProductDetail(productId);

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
        };

        if (productId) {
            fetchProduct();
        } else {
            setLoading(false);
        }
    }, [productId]);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-black text-yellow-400">
                Loading product...
            </div>
        );
    }

    if ( !product) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-black text-white">
                Product not found.
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black px-4 py-10 text-white md:px-10">

            <div className="mx-auto max-w-7xl">

                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="mb-8 flex items-center gap-2 text-zinc-400 transition hover:text-yellow-400"
                >
                    ← Back to Products
                </button>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">

                    {/* Product Images */}
                    <div>

                        {/* Main Image */}
                        <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900">

                            <img
                                src={product.images?.[selectedImage]?.url}
                                alt={product.title}
                                className="h-[400px] w-full object-cover md:h-[550px]"
                            />

                        </div>

                        {/* Thumbnail Images */}
                        <div className="mt-5 flex flex-wrap gap-3">

                            {product.images?.map((image, index) => (
                                <button
                                    key={image._id}
                                    onClick={() => setSelectedImage(index)}
                                    className={`overflow-hidden rounded-xl border-2 transition ${
                                        selectedImage === index
                                            ? "border-yellow-400"
                                            : "border-zinc-800 hover:border-zinc-500"
                                    }`}
                                >
                                    <img
                                        src={image.url}
                                        alt={`${product.title} ${index + 1}`}
                                        className="h-20 w-20 object-cover"
                                    />
                                </button>
                            ))}

                        </div>

                    </div>

                    {/* Product Information */}
                    <div className="flex flex-col justify-center">

                        <span className="mb-4 w-fit rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-1 text-sm text-yellow-400">
                            Clothing Collection
                        </span>

                        {/* Title */}
                        <h1 className="text-4xl font-bold capitalize md:text-5xl">
                            {product.title}
                        </h1>

                        {/* Price */}
                        <p className="mt-5 text-3xl font-semibold text-yellow-400">
                            {new Intl.NumberFormat("en-IN", {
                                style: "currency",
                                currency: product.price.currency || "INR"
                            }).format(product.price.amount)}
                        </p>

                        <div className="my-6 h-px bg-zinc-800" />

                        {/* Description */}
                        <h2 className="mb-3 text-xl font-semibold">
                            Product Description
                        </h2>

                        <p className="leading-relaxed text-zinc-400">
                            {product.description}
                        </p>

                        <div className="my-6 h-px bg-zinc-800" />

                        {/* Product Information */}
                        <div className="space-y-3 text-sm">

                            <p className="text-zinc-400">
                                Product ID:
                                <span className="ml-2 text-white">
                                    {product._id}
                                </span>
                            </p>

                            <p className="text-zinc-400">
                                Added on:
                                <span className="ml-2 text-white">
                                    {new Date(product.createdAt).toLocaleDateString("en-IN")}
                                </span>
                            </p>

                        </div>

                        {/* Action Buttons */}
                        <div className="mt-8 flex flex-col gap-4 sm:flex-row">

                            <button
                                className="flex-1 rounded-xl bg-yellow-400 px-6 py-4 font-semibold text-black transition hover:bg-yellow-500"
                            >
                                Add to Cart
                            </button>

                            <button
                                className="flex-1 rounded-xl border border-yellow-400 px-6 py-4 font-semibold text-yellow-400 transition hover:bg-yellow-400 hover:text-black"
                            >
                                Buy Now
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default ProductDetails;