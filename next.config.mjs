/** @type {import('next').NextConfig} */
const nextConfig = {
    // ⚠️ Ignore TS errors during build (as you already had)
    typescript: {
        ignoreBuildErrors: true,
    },

    // ⚠️ Disable image optimization (ngrok / dev-safe)
    images: {
        unoptimized: true,
    },

    // ⚠️ Ignore ESLint during builds
    eslint: {
        ignoreDuringBuilds: true,
    },

    // ✅ REMOVE NGROK WARNING PAGE
    async headers() {
        return [
            {
                source: "/:path*",
                headers: [
                    {
                        key: "ngrok-skip-browser-warning",
                        value: "true",
                    },
                ],
            },
        ]
    },
}

export default nextConfig
