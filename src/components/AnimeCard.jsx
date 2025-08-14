import React from "react";

function AnimeCard({ title, image, type, synopsis, rating }) {
	return (
		<div className="bg-gradient-to-br from-[#1e3a8a] via-[#3b82f6] to-[#60a5fa] p-5 rounded-2xl shadow-2xl hover:scale-[1.03] transition-transform duration-300 cursor-pointer group border border-blue-200/20 max-w-sm">
			{/* Image Section */}
			<div className="h-90 rounded-xl overflow-hidden relative shadow-inner">
				<img
					src={image}
					alt={title}
					className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
				/>
				<div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent group-hover:opacity-100 transition-opacity duration-300"></div>

				{/* Interactive Overlay (optional icons or buttons) */}
				<div className="absolute top-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
					<button className="p-2 bg-white/20 hover:bg-white/30 rounded-full text-white backdrop-blur">
						❤️
					</button>
					<button className="p-2 bg-white/20 hover:bg-white/30 rounded-full text-white backdrop-blur">
						🔗
					</button>
				</div>
			</div>

			{/* Title */}
			<h3 className="text-2xl mt-4 font-semibold text-white group-hover:text-blue-100 transition-colors duration-300">
				{title}
			</h3>

			{/* Type Label */}
			<p className="text-sm text-blue-100/80 mt-1 italic">{type}</p>
			<p className="text-sm text-gray-900/80 mt-1 italic">⭐ {rating} / 10</p>

			{/* Synopsis */}
			<p className="text-sm text-white/90 mt-3 line-clamp-4">
				{synopsis ? (
					synopsis
				) : (
					<span className="text-white/50">No synopsis available.</span>
				)}
			</p>
		</div>
	);
}

export default AnimeCard;
