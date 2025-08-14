import { useNavigate } from "react-router-dom";

export default function HeroSection() {
	const navigateButton = useNavigate();
	return (
		<section
			className="h-screen bg-cover bg-center relative flex items-center justify-center text-center "
			style={{
				backgroundImage:
					"url(https://wallpapers.com/images/featured/dark-anime-scenery-wot9wg412s7h8yxa.jpg)",
			}}
		>
			<div className="absolute inset-0 bg-url[()]"></div>
			<div className="relative z-10 px-4">
				<h2 className="text-4xl md:text-6xl font-bold mb-4 text-gray-300">
					Dive Into the Anime Universe
				</h2>
				<p className="mb-6 text-lg md:text-xl text-gray-300">
					Watch your favorite anime anywhere, anytime — new episodes daily!
				</p>
				<button onClick={()=>navigateButton('/AnimeList')} className="bg-accent hover:bg-pink-600 text-white px-6 py-3 rounded-lg transition-all font-semibold">
					Start Watching
				</button>
			</div>
		</section>
	);
}
