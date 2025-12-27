import React, { useState } from "react";

const PoultryPage = () => {
  const [selectedBird, setSelectedBird] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  const birdTypes = [
    {
      id: 1,
      name: "Rhode Island Red Hens",
      image: "/images/rhode-island.jpg",
      description: "Hardy, productive layers known for their rich brown eggs",
      eggsPerWeek: "5-6",
      temperament: "Docile, friendly",
      specialty: "Excellent brown egg layers",
    },
    {
      id: 2,
      name: "Buff Orpington",
      image: "/images/buff-orpington.jpg",
      description: "Large, fluffy birds perfect for both eggs and meat",
      eggsPerWeek: "4-5",
      temperament: "Very calm, great with children",
      specialty: "Dual purpose breed",
    },
    {
      id: 3,
      name: "Australorp",
      image: "/images/australorp.jpg",
      description: "World record holders for egg production",
      eggsPerWeek: "6-7",
      temperament: "Gentle, quiet",
      specialty: "Champion egg layers",
    },
  ];

  const products = [
    {
      id: 1,
      name: "Farm Fresh Eggs",
      price: "Ksh 350",
      unit: "dozen",
      image: "/images/eggs.jpg",
      description: "Pasture-raised eggs with vibrant orange yolks",
      inStock: true,
    },
    {
      id: 2,
      name: "Free-Range Chicken",
      price: "Ksh 1,200",
      unit: "whole bird",
      image: "/images/whole-chicken.jpg",
      description: "Ethically raised, antibiotic-free chicken",
      inStock: true,
    },
    {
      id: 3,
      name: "Organic Chicken Feed",
      price: "Ksh 800",
      unit: "20kg bag",
      image: "/images/chicken-feed.jpg",
      description: "Premium organic feed blend for backyard chickens",
      inStock: false,
    },
  ];

  const handleOrderNow = (product) => {
    alert(`Order placed for: ${product.name}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Hero Section */}
      <div className="relative overflow-hidden h-[600px]">
        <img
          src="/images/poultry-hero.jpg"
          alt="Free-range chickens"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 to-transparent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
            <div className="flex flex-col justify-center h-full max-w-2xl">
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
                <span className="block">Ethical Poultry</span>
                <span className="block text-green-400">Farming</span>
              </h1>
              <p className="mt-6 text-xl text-gray-300 max-w-3xl">
                Our free-range chickens live happy, healthy lives on open
                pastures, producing the freshest eggs and finest poultry you'll
                find anywhere.
              </p>
              <div className="mt-8">
                <a
                  href="#products"
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md text-base font-medium shadow-md">
                  Shop Poultry Products
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab("overview")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "overview"
                  ? "border-green-500 text-green-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}>
              Overview
            </button>
            <button
              onClick={() => setActiveTab("birds")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "birds"
                  ? "border-green-500 text-green-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}>
              Our Birds
            </button>
            <button
              onClick={() => setActiveTab("practices")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "practices"
                  ? "border-green-500 text-green-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}>
              Farm Practices
            </button>
            <button
              onClick={() => setActiveTab("products")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "products"
                  ? "border-green-500 text-green-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}>
              Products
            </button>
          </nav>
        </div>
      </div>

      {/* Content Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900">
                Pasture-Raised Poultry Excellence
              </h2>
              <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
                For over three generations, our family has been committed to
                raising healthy, happy chickens using traditional, sustainable
                methods.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Our Commitment to Animal Welfare
                </h3>
                <p className="text-gray-600 mb-4">
                  Every bird in our care lives according to their natural
                  behaviors. Our chickens roam freely across 50 acres of lush
                  pasture, with access to fresh grass, insects, and clean water
                  at all times.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-green-500 mr-2"></i>
                    No antibiotics or hormones
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-green-500 mr-2"></i>
                    Spacious, stress-free environment
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-green-500 mr-2"></i>
                    Natural diet supplementation
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-green-500 mr-2"></i>
                    Regular veterinary care
                  </li>
                </ul>
              </div>
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img
                  src="/images/happy-chickens.jpg"
                  alt="Happy free-range chickens"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900">
                  By the Numbers
                </h3>
              </div>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">200+</div>
                  <div className="text-gray-600">Happy Birds</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">50</div>
                  <div className="text-gray-600">Acres of Pasture</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">
                    1,000+
                  </div>
                  <div className="text-gray-600">Eggs per Week</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">3</div>
                  <div className="text-gray-600">Generations of Care</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Our Birds Tab */}
        {activeTab === "birds" && (
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900">
                Meet Our Feathered Family
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                We carefully select heritage breeds known for their hardiness,
                productivity, and gentle temperaments.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {birdTypes.map((bird) => (
                <div
                  key={bird.id}
                  className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transform transition-transform hover:scale-105"
                  onClick={() => setSelectedBird(bird)}>
                  <div className="h-48 overflow-hidden">
                    <img
                      src={bird.image}
                      alt={bird.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {bird.name}
                    </h3>
                    <p className="text-gray-600 mb-4">{bird.description}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Eggs/Week:</span>
                        <span className="font-medium">{bird.eggsPerWeek}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Temperament:</span>
                        <span className="font-medium">{bird.temperament}</span>
                      </div>
                    </div>
                    <div className="mt-4 text-center">
                      <button className="text-green-600 hover:text-green-500 font-medium">
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Farm Practices Tab */}
        {activeTab === "practices" && (
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900">
                Sustainable Farming Practices
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Our holistic approach benefits the birds, the land, and our
                community.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Daily Care Routine
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-green-600 font-bold text-sm">
                        6
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">
                        Morning Feed
                      </h4>
                      <p className="text-gray-600">
                        Fresh water and organic feed supplement
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-green-600 font-bold text-sm">
                        10
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">
                        Health Check
                      </h4>
                      <p className="text-gray-600">
                        Individual bird inspection and care
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-green-600 font-bold text-sm">
                        3
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">
                        Egg Collection
                      </h4>
                      <p className="text-gray-600">
                        Fresh eggs gathered and cleaned
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-green-600 font-bold text-sm">
                        7
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">
                        Evening Secure
                      </h4>
                      <p className="text-gray-600">
                        Safe housing for nighttime protection
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Regenerative Practices
                </h3>
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h4 className="font-bold text-gray-900 mb-2">
                      Rotational Grazing
                    </h4>
                    <p className="text-gray-600">
                      Birds are moved to fresh pasture regularly, allowing grass
                      to recover and preventing overgrazing.
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h4 className="font-bold text-gray-900 mb-2">
                      Natural Fertilization
                    </h4>
                    <p className="text-gray-600">
                      Chicken manure naturally enriches our soil, reducing the
                      need for external fertilizers.
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h4 className="font-bold text-gray-900 mb-2">
                      Pest Management
                    </h4>
                    <p className="text-gray-600">
                      Our chickens naturally control insects and pests,
                      maintaining ecological balance.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === "products" && (
          <div id="products" className="space-y-12">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900">
                Fresh Poultry Products
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                From our farm to your table - the freshest, highest quality
                poultry products available.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-xl overflow-hidden shadow-lg transition-transform duration-300 hover:shadow-xl hover:-translate-y-1">
                  <div className="h-64 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="text-xl font-semibold text-gray-800">
                        {product.name}
                      </h3>
                      <span
                        className={`text-xs font-medium px-2.5 py-0.5 rounded ${
                          product.inStock
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}>
                        {product.inStock ? "In Stock" : "Out of Stock"}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{product.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium">
                        {product.price}/{product.unit}
                      </span>
                      <button
                        onClick={() => handleOrderNow(product)}
                        disabled={!product.inStock}
                        className={`px-4 py-2 rounded-lg transition duration-300 ${
                          product.inStock
                            ? "bg-green-600 text-white hover:bg-green-700 cursor-pointer"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}>
                        {product.inStock ? "Order Now" : "Out of Stock"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-green-50 rounded-lg p-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Custom Orders Available
                </h3>
                <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                  Planning a special event or need larger quantities? We accept
                  custom orders with advance notice. Contact us to discuss your
                  needs.
                </p>
                <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md text-base font-medium shadow-md">
                  Request Custom Order
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bird Details Modal */}
      {selectedBird && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-gray-900">
                  {selectedBird.name}
                </h3>
                <button
                  onClick={() => setSelectedBird(null)}
                  className="text-gray-400 hover:text-gray-600">
                  <i className="fas fa-times text-xl"></i>
                </button>
              </div>
              <img
                src={selectedBird.image}
                alt={selectedBird.name}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <p className="text-gray-600 mb-4">{selectedBird.description}</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900">
                    Egg Production
                  </h4>
                  <p className="text-gray-600">
                    {selectedBird.eggsPerWeek} eggs per week
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900">Temperament</h4>
                  <p className="text-gray-600">{selectedBird.temperament}</p>
                </div>
              </div>
              <div className="mt-4 bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Specialty</h4>
                <p className="text-gray-600">{selectedBird.specialty}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Section */}
      <div className="py-16 bg-green-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4">
            Ready to Try Our Farm-Fresh Products?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Contact us today to place an order or schedule a visit to see our
            ethical farming practices in action.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-700 px-6 py-3 rounded-md font-medium hover:bg-gray-100 transition duration-300">
              Call (555) 123-4567
            </button>
            <button className="bg-green-600 text-white px-6 py-3 rounded-md font-medium hover:bg-green-800 transition duration-300">
              Email Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PoultryPage;
