import { useEffect, useState } from "react";
import { ArrowRight, Clock3, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import { formatINR } from "../lib/utils";

const API_URL =
	import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const discountRates = [20, 15, 25, 10, 30, 18];

export default function Deals() {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		const loadDeals = async () => {
			try {
				const response = await fetch(`${API_URL}/products`);
				if (!response.ok) throw new Error("Unable to load deals");

				const data = await response.json();
				setProducts(data.slice(0, 6));
			} catch (requestError) {
				setError(requestError.message);
			} finally {
				setLoading(false);
			}
		};

		loadDeals();
	}, []);

	return (
		<main className="min-h-[calc(100vh-68px)] bg-[#FDFAF4] px-6 py-16 text-[#12110F] sm:px-10 lg:px-24 lg:py-24">
			<header className="mx-auto mb-14 max-w-3xl text-center">
				<p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#C8402A]">
					Limited-time offers
				</p>
				<h1 className="font-serif text-5xl font-black leading-none sm:text-6xl">
					Good things, better prices.
				</h1>
				<p className="mx-auto mt-6 max-w-xl text-base leading-7 text-[#6B6560]">
					A few of our favorite products, marked down for a little while.
				</p>
			</header>

			{loading && (
				<p className="py-16 text-center text-sm text-[#6B6560]">Loading deals...</p>
			)}

			{error && <p className="py-16 text-center text-red-600">{error}</p>}

			{!loading && !error && products.length === 0 && (
				<p className="py-16 text-center text-[#6B6560]">No deals available right now.</p>
			)}

			{!loading && !error && products.length > 0 && (
				<section className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{products.map((product, index) => {
						const productId = product._id || product.id;
						const discount = discountRates[index % discountRates.length];
						const originalPrice = Number(product.price);
						const salePrice = originalPrice * (1 - discount / 100);

						return (
							<article
								key={productId}
								className="overflow-hidden rounded-3xl border border-[#E4D6D2] bg-white shadow-sm"
							>
								<div className="relative h-60 bg-[#EFE5E2]">
									<img
										src={product.images?.[0]}
										alt={product.title}
										className="h-full w-full object-cover"
									/>
									<span className="absolute left-4 top-4 rounded-full bg-[#C8402A] px-3 py-1 text-xs font-bold text-white">
										{discount}% OFF
									</span>
								</div>

								<div className="p-5">
									<p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C8402A]">
										<Tag className="h-3.5 w-3.5" /> Deal of the day
									</p>
									<h2 className="line-clamp-2 min-h-14 text-lg font-bold text-slate-900">
										{product.title}
									</h2>
									<div className="mt-4 flex items-end gap-3">
										<span className="text-2xl font-bold text-[#C8402A]">
											  {formatINR(salePrice)}
										</span>
										<span className="pb-0.5 text-sm text-slate-400 line-through">
											  {formatINR(originalPrice)}
										</span>
									</div>
									<div className="mt-5 flex items-center justify-between gap-4">
										<span className="flex items-center gap-1.5 text-xs text-slate-500">
											<Clock3 className="h-4 w-4" /> Ends soon
										</span>
										<Link
											to={`/shop/${productId}`}
											className="inline-flex items-center gap-2 rounded-full bg-[#12110F] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#C8402A]"
										>
											View deal
											<ArrowRight className="h-4 w-4" />
										</Link>
									</div>
								</div>
							</article>
						);
					})}
				</section>
			)}
		</main>
	);
}
