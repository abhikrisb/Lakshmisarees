import { Award, Heart, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl sm:text-5xl font-serif text-red-900 mb-8 text-center">
          About Lakshmi Sarees
        </h1>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Welcome to Lakshmi Sarees, where tradition, grace, and craftsmanship come together to celebrate the beauty of Indian attire. For over three decades, our store has been a trusted destination for customers seeking authentic, handpicked sarees, dhotis, blouses, kalyanam blouses, and exclusive gift sets.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
             Lakshmi Sarees was founded by Mrs. Pankajam Sundararajan, a passionate entrepreneur with a deep love for Indian textiles and traditional craftsmanship. With an eye for quality and a heart dedicated to preserving cultural heritage, she envisioned a space where every customer could experience the richness of India’s weaving traditions.

Her journey began with a simple mission:
to bring the finest handcrafted sarees and ethnic wear from master weavers across India to every woman and family who value authenticity, elegance, and timeless beauty.

Under her leadership, Lakshmi Sarees has grown into a trusted household name, known for its commitment to quality, honesty, and customer satisfaction.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              At Lakshmi Sarees, we believe that a saree is not just a garment, but a celebration of culture,
              heritage, and the grace of Indian womanhood. Whether it's a wedding, festival, or any special
              occasion, we are here to make your moments memorable with our exquisite collection.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <Award className="h-16 w-16 text-amber-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-red-900 mb-3">Premium Quality</h3>
            <p className="text-gray-600">
              Every saree is handpicked and quality-checked to ensure you get the finest products.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <Heart className="h-16 w-16 text-red-700 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-red-900 mb-3">Customer First</h3>
            <p className="text-gray-600">
              Your satisfaction is our priority. We go the extra mile to ensure you're delighted.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <Users className="h-16 w-16 text-green-700 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-red-900 mb-3">Trusted by Thousands</h3>
            <p className="text-gray-600">
              Join our family of satisfied customers who trust us for their special occasions.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900 to-amber-900 rounded-lg p-12 text-center text-white">
          <h2 className="text-3xl font-serif mb-4">Visit Our Store</h2>
          <p className="text-xl text-amber-100 mb-2">No. 19/7C, 8th Street,(Near Sidney Hospital), Nanganallur, Chennai - 61.</p>
          <p className="text-lg text-amber-200">Open Daily: 10:00 AM - 9:00 PM</p>
        </div>
      </div>
    </div>
  );
}
