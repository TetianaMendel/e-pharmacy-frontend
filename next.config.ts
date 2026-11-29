import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "res.cloudinary.com",
                port: "",
                pathname: "/vnsmcrgm/image/upload/**",
                search: "",
            },
        ],
    },
};

export default nextConfig;
