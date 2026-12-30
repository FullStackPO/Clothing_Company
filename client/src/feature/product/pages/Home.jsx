import React, { useEffect, useState } from "react";
import { useProduct } from "../hook/useProduct";
import { useSelector } from "react-redux";
import { useNavigate } from 'react-router'

const Home = () => {

    const navigate = useNavigate()

    const { handleBuyerProducts } = useProduct();

    const product = useSelector(
        (state) => state.product?.buyerProducts
    ) || [];

    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                await handleBuyerProducts();
            } catch (err) {
                console.log(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const currencySymbol = {
        INR: "₹",
        US: "$",
        JPY: "¥"
    };

    const filteredProducts = product.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-black text-white">

            {/* Navbar */}
            <header className="sticky top-0 z-50 border-b border-yellow-500/20 bg-black/95 backdrop-blur-lg">

                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

                    <div className="flex items-center gap-3">

                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-400 font-black text-black">
                            TG
                        </div>

                        <div>
                            <h1 className="text-xl font-bold tracking-wider text-yellow-400 sm:text-2xl">
                                Thread & Gold
                            </h1>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-400">
                                Premium Clothing
                            </p>
                        </div>

                    </div>

                    <a
                        className="rounded-xl border border-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600 hover:text-black"
                    >
                        LOGOUT
                    </a>

                </div>

            </header>

            {/* Product Collection */}
            <main
                id="collection"
                className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6 lg:px-8 lg:py-14"
            >

                {/* Collection Heading */}
                <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                    <div>

                        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-yellow-400">
                            Our Collection
                        </p>

                        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                            Explore Products
                        </h2>

                        <p className="mt-2 text-sm text-zinc-400">
                            Find your next favourite outfit.
                        </p>

                    </div>

                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search clothing..."
                        className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none transition placeholder:text-zinc-500 focus:border-yellow-400 sm:w-64"
                    />

                </div>

                {/* Loading */}
                {loading && (
                    <div className="flex flex-col items-center gap-4 py-16">

                        <div className="h-10 w-10 animate-spin rounded-full border-4 border-zinc-700 border-t-yellow-400"></div>

                        <p className="text-zinc-400">
                            Loading products...
                        </p>

                    </div>
                )}

                {/* Empty State */}
                {!loading && filteredProducts.length === 0 && (
                    <div className="rounded-2xl border-2 border-dashed border-zinc-800 py-16 text-center">

                        <h3 className="text-xl font-semibold text-yellow-400">
                            No products found
                        </h3>

                        <p className="mt-2 text-sm text-zinc-400">
                            {search
                                ? "Try searching with another name."
                                : "New collections are coming soon."}
                        </p>

                    </div>
                )}

                {/* Product Cards */}
                {!loading && (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                        {filteredProducts.map((item) => (
                            <div
                                key={item._id}
                                onClick={() => navigate(`/product/${item._id}`)}
                                className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 transition duration-300 hover:-translate-y-1 hover:border-yellow-400/60 hover:shadow-lg hover:shadow-yellow-500/10"
                            >

                                {/* Product Image */}
                                <div className="relative aspect-[4/5] overflow-hidden bg-zinc-900">

                                    {item.images?.[0]?.url ? (
                                        <img
                                            src={item.images[0].url}
                                            alt={item.title}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-zinc-500">
                                            No Image
                                        </div>
                                    )}

                                    <span className="absolute right-3 top-3 rounded-full bg-black/80 px-3 py-1 text-xs text-yellow-400">
                                        {item.images?.length || 0} Images
                                    </span>

                                </div>

                                {/* Product Details */}
                                <div className="space-y-3 p-5">

                                    <h3 className="truncate text-xl font-semibold capitalize">
                                        {item.title}
                                    </h3>

                                    <p className="line-clamp-2 text-sm text-zinc-400">
                                        {item.description}
                                    </p>

                                    <div className="flex items-center justify-between border-t border-zinc-800 pt-4">

                                        <span className="text-2xl font-bold text-yellow-400">
                                            {currencySymbol[item.price?.currency]}
                                            {" "}
                                            {item.price?.amount?.toLocaleString()}
                                        </span>

                                        <span className="text-xs text-zinc-500">
                                            {item.price?.currency}
                                        </span>

                                    </div>

                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </main>

            {/* Footer */}
            <footer className="border-t border-yellow-500/20 bg-zinc-950">

                <div className="mx-auto max-w-7xl px-6 py-8 text-center">

                    <h2 className="text-2xl font-bold tracking-wider text-yellow-400">
                        Thread & Gold
                    </h2>

                    <p className="mt-2 text-sm text-zinc-400">
                        Premium fashion. Timeless style.
                    </p>

                    <p className="mt-4 text-xs text-zinc-500">
                        © {new Date().getFullYear()} Thread & Gold.
                        All rights reserved.
                    </p>

                </div>

            </footer>

        </div>
    );
};

export default Home;