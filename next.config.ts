import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The site is one page now; old page URLs land on their section.
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/profile", destination: "/#about", permanent: true },
      { source: "/projects", destination: "/#work", permanent: true },
      { source: "/work", destination: "/#work", permanent: true },
      { source: "/work/:path*", destination: "/#work", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ]
  },
  async rewrites() {
    return [
      {
        source: "/motionlab",
        destination: "https://motionlab-six.vercel.app/motionlab",
      },
      {
        source: "/motionlab/:path*",
        destination: "https://motionlab-six.vercel.app/motionlab/:path*",
      },
      {
        source: "/pokelab",
        destination: "https://pokelab-steel.vercel.app/pokelab",
      },
      {
        source: "/pokelab/:path*",
        destination: "https://pokelab-steel.vercel.app/pokelab/:path*",
      },
      {
        source: "/spendwise",
        destination: "https://spendwise-ten-murex.vercel.app/spendwise",
      },
      {
        source: "/spendwise/:path*",
        destination: "https://spendwise-ten-murex.vercel.app/spendwise/:path*",
      },
    ]
  },
}

export default nextConfig
