import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	reactStrictMode: true,
	output: "export",
	experimental: {
		optimizePackageImports: 
		[
			"react-dom",
		]
	},
};

export default nextConfig;
