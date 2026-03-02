import PageWrapper from "@/components/PageWrapper";

export const metadata = {
  title: "About Us of RaaZ",
  description: "Learn more about RaaZ ecommerce platform.",
};

export default function About() {
  return (
    <PageWrapper>
      <section className="max-w-5xl mx-auto py-20 px-4">

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-extrabold mb-8 text-center">
          About <span className="text-red-600">RaaZ</span>
        </h1>

        {/* Intro Card */}
        <div className="
          bg-white/80
          backdrop-blur
          border
          border-gray-200
          rounded-2xl
          shadow-sm
          p-8
          text-center
          mb-14
        ">
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            RaaZ is a next-generation e-commerce platform designed to make online
            shopping simple, fast, and enjoyable. We bring together electronics,
            fashion, and lifestyle products in one trusted place.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed">
            Our goal is to deliver quality products, transparent pricing,
            and a smooth shopping experience backed by reliable customer support.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          <div className="
            p-8
            border
            border-gray-200
            rounded-2xl
            bg-white
            shadow-sm
            hover:shadow-xl
            hover:-translate-y-1
            transition-all
            duration-300
            text-center
          ">
            <h3 className="text-xl font-semibold mb-3">🚚 Fast Delivery</h3>
            <p className="text-gray-500">
              Quick, safe, and reliable delivery that brings your orders right
              to your doorstep.
            </p>
          </div>

          <div className="
            p-8
            border
            border-gray-200
            rounded-2xl
            bg-white
            shadow-sm
            hover:shadow-xl
            hover:-translate-y-1
            transition-all
            duration-300
            text-center
          ">
            <h3 className="text-xl font-semibold mb-3">🔒 Secure Payments</h3>
            <p className="text-gray-500">
              Advanced security systems ensure your payments and data remain
              fully protected.
            </p>
          </div>

          <div className="
            p-8
            border
            border-gray-200
            rounded-2xl
            bg-white
            shadow-sm
            hover:shadow-xl
            hover:-translate-y-1
            transition-all
            duration-300
            text-center
          ">
            <h3 className="text-xl font-semibold mb-3">⭐ Quality Products</h3>
            <p className="text-gray-500">
              Carefully curated high-quality products that offer real value
              for money.
            </p>
          </div>

        </div>

      </section>
    </PageWrapper>
  );
}