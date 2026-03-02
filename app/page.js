import Link from "next/link";
import PageWrapper from "@/components/PageWrapper";

export const metadata = {
  title: "Home Page of RaaZ Ecommerce Store",
  description: "Learn more about RaaZ ecommerce platform.",
};

export default function Home() {
  return (
    <PageWrapper>
      {/* Hero Wrapper (for border) */}
      <div className="mx-4 md:mx-8 border border-gray-300 rounded-3xl">
        
        {/* Hero Section */}
        <section className="relative text-center py-32 overflow-hidden rounded-3xl">
          
          {/* Background Image */}
          <img
            src="https://images.pexels.com/photos/291762/pexels-photo-291762.jpeg"
            alt="hero"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60" />

          {/* Content */}
          <div className="relative z-10 px-4">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-white">
              Welcome to <span className="text-red-500">RaaZ</span>
            </h1>

            <p className="text-gray-200 text-lg max-w-2xl mx-auto mb-8">
              Discover the best products at unbeatable prices.
              Shop electronics, fashion, and more with fast delivery
              and secure checkout.
            </p>

            <Link
              href="/products"
              className="inline-block bg-red-600 text-white px-8 py-3 rounded-xl hover:bg-red-700 transition"
            >
              Shop Now
            </Link>
          </div>

        </section>
      </div>
    </PageWrapper>
  );
}