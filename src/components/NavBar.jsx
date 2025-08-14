import React from "react";
import { Link } from "react-router-dom";

function NavBar() {
	return (
		<div className="navbar bg-blue-950 shadow-xl">
			<div className="navbar-start">
				<div className="dropdown">
					<div
						tabIndex={0}
						role="button"
						className="btn btn-ghost btn-circle"
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							className="h-5 w-5"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
						>
							{" "}
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="2"
								d="M4 6h16M4 12h16M4 18h7"
							/>{" "}
						</svg>
					</div>
					<ul
						tabIndex={0}
						className="menu menu-sm dropdown-content bg-blue-950 rounded-box z-1 mt-3 w-52 p-2 shadow"
					>
						<Link to="/">Homepage</Link>
						<Link to="/Store">Movie</Link>
						<Link to="/Recommendation">Recommendation</Link>
						<Link to="/AboutUs">About Us</Link>
					</ul>
				</div>
			</div>
			<div className="navbar-center">
				<a className="btn btn-ghost text-xl">AnimKu</a>
			</div>
			<div className="navbar-end">
				<input
					type="text"
					placeholder="Search"
					className="rounded-lg input input-bordered w-24 md:w-auto"
				/>
				<div className="dropdown dropdown-end">
					<div
						tabIndex={0}
						role="button"
						className="btn m-1"
					>
						Filter
					</div>
					<ul
						tabIndex={0}
						className="dropdown-content menu bg-blue-900 rounded-box z-1 w-52 p-2 shadow-sm"
					>
						<li>
							<a>Male</a>
						</li>
						<li>
							<a>Female</a>
						</li>
					</ul>
				</div>
			</div>
		</div>
	);
}

export default NavBar;
