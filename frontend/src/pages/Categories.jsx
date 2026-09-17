import {
	ArrowRight,
	Armchair,
	BookOpen,
	Dumbbell,
	House,
	Laptop,
	Shirt,
	Sparkles,
	Watch,
} from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
	{
		name: "Fashion",
		description: "Everyday pieces, statement layers, and new-season style.",
		count: "12,400+ items",
		icon: Shirt,
		className: "bg-[#F2E8E5] border-[#C8402A]/15",
		iconClassName: "bg-[#C8402A] text-white",
	},
	{
		name: "Electronics",
		description: "Smart essentials for work, play, and everything between.",
		count: "8,200+ items",
		icon: Laptop,
		className: "bg-[#E8EDE7] border-[#4A6741]/15",
		iconClassName: "bg-[#4A6741] text-white",
	},
	{
		name: "Home & Living",
		description: "Make your space feel considered, comfortable, and yours.",
		count: "6,800+ items",
		icon: House,
		className: "bg-[#FAF3E0] border-[#B8922A]/20",
		iconClassName: "bg-[#B8922A] text-white",
	},
	{
		name: "Sports & Fitness",
		description: "Reliable gear to keep your routine moving forward.",
		count: "4,500+ items",
		icon: Dumbbell,
		className: "bg-[#E7E8ED] border-[#12110F]/10",
		iconClassName: "bg-[#12110F] text-white",
	},
	{
		name: "Beauty & Care",
		description: "Small rituals and thoughtful care for every day.",
		count: "3,100+ items",
		icon: Sparkles,
		className: "bg-[#F1E7EF] border-[#8B4F78]/15",
		iconClassName: "bg-[#8B4F78] text-white",
	},
	{
		name: "Accessories",
		description: "The finishing touches that make a look your own.",
		count: "2,900+ items",
		icon: Watch,
		className: "bg-[#E9EEF3] border-[#52708A]/15",
		iconClassName: "bg-[#52708A] text-white",
	},
	{
		name: "Furniture",
		description: "Practical silhouettes and pieces built to settle in.",
		count: "1,800+ items",
		icon: Armchair,
		className: "bg-[#EEE8DF] border-[#876D52]/15",
		iconClassName: "bg-[#876D52] text-white",
	},
	{
		name: "Books & Media",
		description: "Stories, ideas, and inspiration for slower moments.",
		count: "1,200+ items",
		icon: BookOpen,
		className: "bg-[#E8EDF0] border-[#42616A]/15",
		iconClassName: "bg-[#42616A] text-white",
	},
];

export default function Categories() {
	return (
		<main className="min-h-[calc(100vh-68px)] bg-[#FDFAF4] px-6 py-16 text-[#12110F] sm:px-10 lg:px-24 lg:py-24">
			<header className="mx-auto mb-14 max-w-3xl text-center">
				<p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#C8402A]">
					Find your next favorite
				</p>
				<h1 className="font-serif text-5xl font-black leading-none sm:text-6xl">
					Shop by category
				</h1>
				<p className="mx-auto mt-6 max-w-xl text-base leading-7 text-[#6B6560]">
					Explore carefully chosen collections for the way you dress, live,
					move, and spend your time.
				</p>
			</header>

			<section className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
				{categories.map((category) => {
					const Icon = category.icon;

					return (
						<Link
							key={category.name}
							to="/shop"
							className={`group flex min-h-72 flex-col rounded-3xl border p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${category.className}`}
						>
							<span
								className={`flex h-12 w-12 items-center justify-center rounded-2xl ${category.iconClassName}`}
							>
								<Icon className="h-6 w-6" />
							</span>

							<div className="mt-auto">
								<p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#6B6560]">
									{category.count}
								</p>
								<h2 className="font-serif text-2xl font-bold">{category.name}</h2>
								<p className="mt-2 max-w-xs text-sm leading-6 text-[#6B6560]">
									{category.description}
								</p>
								<span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#12110F]">
									Explore collection
									<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
								</span>
							</div>
						</Link>
					);
				})}
			</section>
		</main>
	);
}
