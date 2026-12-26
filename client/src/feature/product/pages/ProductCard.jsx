import React, { useState } from "react";

const ProductCard = ({ product }) => {

    const [currentImage, setCurrentImage] = useState(0);

    const images = product?.images || [];
    if (!product) return null;

    const nextImage = () => {
        setCurrentImage((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setCurrentImage((prev) =>
            (prev - 1 + images.length) % images.length
        );
    };

    const currencySymbol = {
        INR: "₹",
        US: "$",
        JPY: "¥"
    };

    return (
        <div className="overflow-hidden rounded-2xl border
            border-zinc-800 bg-zinc-900 transition
            hover:border-yellow-400">

            {/* Product Images */}
            <div className="relative aspect-[4/5] bg-zinc-800">

                {images.length > 0 ? (
                    <img
                        src={images[currentImage]?.url}
                        alt={`${product.title} - Image ${currentImage + 1}`}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <div className="flex h-full items-center
                        justify-center text-zinc-500">
                        No Image
                    </div>
                )}

                {/* Navigation Buttons */}
                {images.length > 1 && (
                    <>
                        <button
                            type="button"
                            onClick={prevImage}
                            aria-label="Previous image"
                            className="absolute left-2 top-1/2
                                -translate-y-1/2 rounded-full
                                bg-black/70 px-3 py-2 text-white
                                hover:bg-yellow-400 hover:text-black"
                        >
                            ❮
                        </button>

                        <button
                            type="button"
                            onClick={nextImage}
                            aria-label="Next image"
                            className="absolute right-2 top-1/2
                                -translate-y-1/2 rounded-full
                                bg-black/70 px-3 py-2 text-white
                                hover:bg-yellow-400 hover:text-black"
                        >
                            ❯
                        </button>
                    </>
                )}

                {/* Image Counter */}
                {images.length > 0 && (
                    <span className="absolute right-3 top-3
                        rounded-full bg-black/80 px-3 py-1
                        text-xs text-yellow-400">
                        {currentImage + 1}/{images.length}
                    </span>
                )}

                {/* Image Indicators */}
                {images.length > 1 && (
                    <div className="absolute bottom-3 left-0
                        flex w-full justify-center gap-2">

                        {images.map((image, index) => (
                            <button
                                key={image._id || index}
                                type="button"
                                onClick={() => setCurrentImage(index)}
                                aria-label={`Show image ${index + 1}`}
                                className={`h-2 w-2 rounded-full ${
                                    currentImage === index
                                        ? "bg-yellow-400"
                                        : "bg-white/60"
                                }`}
                            />
                        ))}

                    </div>
                )}

            </div>

            {/* Product Details */}
            <div className="space-y-3 p-5">

                <h3 className="truncate text-xl font-semibold text-white">
                    {product.title}
                </h3>

                <p className="line-clamp-2 text-sm text-zinc-400">
                    {product.description}
                </p>

                <div className="flex items-center justify-between
                    border-t border-zinc-800 pt-4">

                    <span className="text-xl font-bold text-yellow-400">
                        {currencySymbol[product.price?.currency]}
                        {" "}
                        {product.price?.amount?.toLocaleString()}
                    </span>

                    <span className="text-xs text-zinc-500">
                        {product.price?.currency}
                    </span>

                </div>

            </div>

        </div>
    );
};

export default ProductCard;