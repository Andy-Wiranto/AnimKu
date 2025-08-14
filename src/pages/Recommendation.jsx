import React, { useState } from "react";
import NavBar from "../components/NavBar";
import { useNavigate } from "react-router-dom";

function Recommendation() {
	const [input, setInput] = useState("");
	const [comment, setComment] = useState([]);

	const handleSubmit = () => {
		if (input == "") {
			alert("Please enter your recommendation");
			return;
		}
		const dictionary = {
			key: Date.now(),
			value: input,
		};
		setComment([...comment, dictionary]);
		setInput("");
	};
	const handleDelete = (key) => {
		const updatedComment = comment.filter((item) => item.key != key);
		setComment(updatedComment);
	};

	const navigateButton = useNavigate();

	return (
		<>
			<div
				className="min-h-screen flex items-center justify-center px-4"
				style={{
					backgroundImage:
						"url(https://wallpapers.com/images/featured/dark-anime-scenery-wot9wg412s7h8yxa.jpg)",
					backgroundSize: "cover",
					backgroundPosition: "center",
					backgroundAttachment: "fixed",
				}}
			>
				<div className="bg-blue-950 shadow-lg rounded-xl p-6 w-full max-w-md">
					<h2 className="text-2xl font-semibold text-white mb-4">
						Leave a Comment
					</h2>
					<div className="flex gap-2 mb-4">
						<input
							type="text"
							placeholder="Add a comment..."
							className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
							value={input}
							onChange={(e) => setInput(e.target.value)}
						/>
						<button
							onClick={handleSubmit}
							className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
						>
							Submit
						</button>
					</div>

					<div className="space-y-3">
						{comment.map((item) => (
							<div
								key={item.key}
								className="flex justify-between items-start bg-blue-950 p-3 rounded-md shadow-sm"
							>
								<p className="text-gray-100">{item.value}</p>
								<button
									onClick={() => handleDelete(item.key)}
									className="text-red-500 hover:text-red-700 text-sm font-medium"
								>
									Delete
								</button>
							</div>
						))}
						{comment.length === 0 && (
							<p className="text-gray-400 text-sm text-center">
								No comments yet.
							</p>
						)}
					</div>
					<button
						onClick={() => navigateButton("/")}
						className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors w-full"
					>
						Back to Home
					</button>
				</div>
			</div>
		</>
	);
}

export default Recommendation;
