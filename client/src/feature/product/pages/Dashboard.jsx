import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { useProduct } from "../hook/useProduct";
import ProductCard from "./ProductCard";

const Dashboard = () => {

    const navigate = useNavigate();

    const { handlegetProduct } = useProduct();

    const products = useSelector(
    (state) => state.product.products
    ) || [];

    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchProducts = async () => {
            try {
                await handlegetProduct();
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to fetch products."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();

    }, []);

    const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
    );

    const currencySymbol = {
        INR: "₹",
        US: "$",
        JPY: "¥"
    };

    return (
        <div className="min-h-screen bg-black text-white">

            {/* Navbar */}
            <header className="border-b border-yellow-500/20 bg-zinc-950">

                <div className="mx-auto flex max-w-7xl
                    items-center justify-between px-5 py-5">

                    <h1 className="text-xl font-bold
                        tracking-wider text-yellow-400 sm:text-2xl">
                        Thread & Gold
                    </h1>

                    <span className="text-sm text-zinc-400">
                        Seller Studio
                    </span>

                </div>

            </header>

            {/* Main Container */}
            <main className="mx-auto max-w-7xl
                px-4 py-8 sm:px-6 lg:py-12">

                <div className="overflow-hidden rounded-3xl
                    border border-zinc-800 bg-zinc-950
                    shadow-2xl shadow-yellow-500/5">

                    {/* Dashboard Header */}
                    <div className="border-b border-zinc-800
                        bg-gradient-to-r from-zinc-900 to-black
                        p-6 sm:p-8">

                        <p className="mb-2 text-xs font-semibold
                            uppercase tracking-[0.3em] text-yellow-400">
                            Thread & Gold Collection
                        </p>

                        <div className="flex flex-col gap-5
                            sm:flex-row sm:items-center
                            sm:justify-between">

                            <div>

                                <h2 className="text-3xl font-bold
                                    sm:text-4xl">
                                    Seller Dashboard
                                </h2>

                                <p className="mt-2 text-sm text-zinc-400">
                                    Manage your clothing collection.
                                </p>

                            </div>

                            <button
                                type="button"
                                onClick={() =>
                                    navigate("/seller/create-product")
                                }
                                className="rounded-xl bg-yellow-400
                                    px-6 py-3 font-bold text-black
                                    transition hover:bg-yellow-300"
                            >
                                + Add Product
                            </button>

                        </div>

                    </div>

                    {/* Dashboard Body */}
                    <div className="space-y-6 p-5 sm:p-8">

                        {/* Total Products */}
                        <div className="rounded-2xl border
                            border-yellow-500/20
                            bg-gradient-to-r from-yellow-500/10
                            to-zinc-900 p-5">

                            <p className="text-sm text-zinc-400">
                                Total Products
                            </p>

                            <h3 className="mt-2 text-3xl
                                font-bold text-yellow-400">
                                {loading ? "..." : products.length}
                            </h3>

                        </div>

                        {/* Search */}
                        <div className="flex flex-col gap-4
                            sm:flex-row sm:items-center
                            sm:justify-between">

                            <h3 className="text-xl font-semibold
                                text-yellow-400">
                                My Products
                            </h3>

                            <input
                                type="search"
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                                placeholder="Search products..."
                                className="w-full rounded-xl border
                                    border-zinc-700 bg-zinc-900
                                    px-4 py-3 text-white
                                    placeholder:text-zinc-500
                                    outline-none focus:border-yellow-400
                                    sm:w-64"
                            />

                        </div>

                        {/* Loading */}
                        {loading && (
                            <p className="py-10 text-center text-zinc-400">
                                Loading products...
                            </p>
                        )}

                        {/* Error */}
                        {error && (
                            <p className="rounded-xl bg-red-500/10
                                p-4 text-red-400">
                                {error}
                            </p>
                        )}

                        {/* Empty State */}
                        {!loading && !error &&
                            filteredProducts.length === 0 && (

                            <div className="rounded-2xl border-2
                                border-dashed border-zinc-800
                                px-5 py-12 text-center">

                                <h3 className="text-xl font-semibold">
                                    {search
                                        ? "No matching products"
                                        : "No products yet"}
                                </h3>

                                <p className="mt-2 text-sm text-zinc-400">
                                    {search
                                        ? "Try searching with another name."
                                        : "Add your first clothing product."}
                                </p>

                                {!search && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            navigate("/seller/create-product")
                                        }
                                        className="mt-5 rounded-xl
                                            bg-yellow-400 px-6 py-3
                                            font-semibold text-black
                                            hover:bg-yellow-300"
                                    >
                                        + Add Product
                                    </button>
                                )}

                            </div>

                        )}

                        {/* Product Cards */}
                        {!loading && !error && (
                          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                              {filteredProducts.map((product) => (
                                  <ProductCard
                                      key={product._id}
                                      product={product}
                                  />
                              ))}

                          </div>
                      )}

                    </div>

                </div>

            </main>

        </div>
    );
};

export default Dashboard;