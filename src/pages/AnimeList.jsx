import React, { useState, useEffect } from "react";
import NavBar from "../components/NavBar";
import axios from "axios";
import AnimeCard from "../components/AnimeCard";

function AnimeList() {
	const [input, setInput] = useState("");
	const [anime, setAnime] = useState([]);

	useEffect(() => {
		const getData = async () => {
			let url;
			if (input.trim() == "") {
				url = "https://api.jikan.moe/v4/top/anime";
			} else {
				url = `https://api.jikan.moe/v4/anime?q=${input}`;
			}
			const response = await axios.get(url);
			setAnime(response.data.data);
			console.log(response.data.data);
		};
		getData();
	}, [input]);

	return (
		<div
			className="min-h-screen"
			style={{
				backgroundImage:
					"url(https://wallpapers.com/images/featured/dark-anime-scenery-wot9wg412s7h8yxa.jpg)",
				backgroundSize: "cover",
				backgroundPosition: "center",
				backgroundAttachment: "fixed",
			}}
		>
			<NavBar />
			<div className="p-4 md:p-8">
				<div className="max-w-md mx-auto mb-8">
					<input
						type="text"
						placeholder="Search Anime"
						className="w-full px-4 py-3 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
						value={input}
						onChange={(e) => setInput(e.target.value)}
					/>
				</div>
				<section className="max-w-7xl mx-auto ">
					<h2 className="text-3xl font-semibold text-white mb-6">Anime List</h2>
					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
						{anime.map((item) => (
							<AnimeCard
								title={item.title}
								image={item.images.jpg.image_url}
								type={item.type}
								rating={item.score}
								synopsis={item.synopsis}
							/>
						))}
					</div>
				</section>
			</div>
		</div>
	);
}

export default AnimeList;
