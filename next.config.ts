import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  cacheComponents: true,
  async redirects() {
    return [
      {
        source: "/component/colors",
        destination: "/foundations/color",
        permanent: true,
      },
      {
        source: "/foundations",
        destination: "/foundations/color",
        permanent: true,
      },
      {
        source: "/typography",
        destination: "/foundations/typography",
        permanent: true,
      },
      {
        source: "/foundations/space-and-shape",
        destination: "/foundations/space",
        permanent: true,
      },
      {
        source: "/component/smooth-corners",
        destination: "/foundations/shape",
        permanent: true,
      },
      {
        source: "/component/charts",
        destination: "/component/bar-chart",
        permanent: false,
      },
    ]
  },
}

export default nextConfig
