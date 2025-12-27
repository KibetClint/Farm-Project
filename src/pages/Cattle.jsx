import React, { useState } from "react";

const CattlePage = () => {
  const [selectedAnimal, setSelectedAnimal] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  const cattleTypes = [
    {
      id: 1,
      name: "Jersey Dairy Cows",
      image: "/images/jersey-cow.jpg",
      description: "Small, efficient dairy cows producing rich, creamy milk",
      milkPerDay: "25-30 liters",
      temperament: "Gentle, easy to handle",
      specialty: "High butterfat content milk",
    },
    {
      id: 2,
      name: "Angus Beef Cattle",
      image: "/images/angus-cattle.jpg",
      description: "Premium beef cattle known for marbled, tender meat",
      milkPerDay: "N/A",
      temperament: "Calm, docile",
      specialty: "Superior meat quality",
    },
    {
      id: 3,
      name: "Holstein Friesians",
      image: "/images/holstein.jpg",
      description:
        "High-producing dairy cows with distinctive black and white markings",
      milkPerDay: "35-40 liters",
      temperament: "Mild, intelligent",
      specialty: "High milk volume",
    },
  ];

  const products = [
    {
      id: 1,
      name: "Fresh Whole Milk",
      price: "Ksh 80",
      unit: "liter",
      image: "/images/fresh-milk.jpg",
      description: "Unpasteurized, grass-fed milk from our Jersey cows",
      inStock: true,
    },
    {
      id: 2,
      name: "Grass-Fed Beef",
      price: "Ksh 650",
      unit: "kg",
      image: "/images/beef-cuts.jpg",
      description: "Premium beef from pasture-raised Angus cattle",
      inStock: true,
    },
    {
      id: 3,
      name: "Organic Yogurt",
      price: "Ksh 120",
      unit: "500ml",
      image: "/images/yogurt.jpg",
      description: "Creamy yogurt made from our farm-fresh milk",
      inStock: true,
    },
    {
      id: 4,
      name: "Farmhouse Cheese",
      price: "Ksh 400",
      unit: "250g",
      image: "/images/cheese.jpg",
      description: "Artisanal cheese aged to perfection",
      inStock: false,
    },
    {
      id: 5,
      name: "Organic Butter",
      price: "Ksh 300",
      unit: "250g",
      image: "/images/butter.jpg",
      description: "Rich, creamy butter churned from fresh cream",
      inStock: true,
    },
    {
      id: 6,
      name: "Bone Broth",
      price: "Ksh 250",
      unit: "500ml",
      image: "/images/bone-broth.jpg",
      description: "Nutrient-rich broth slow-cooked from grass-fed bones",
      inStock: true,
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
          src="/images/cattle-hero.jpg"
          alt="Grass-fed cattle grazing"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 to-transparent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
            <div className="flex flex-col justify-center h-full max-w-2xl">
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
                <span className="block">Grass-Fed</span>
                <span className="block text-green-400">Cattle Ranch</span>
              </h1>
              <p className="mt-6 text-xl text-gray-300 max-w-3xl">
                Our cattle graze freely on nutrient-rich pastures, producing the
                finest dairy and beef products while supporting regenerative
                agriculture.
              </p>
              <div className="mt-8">
                <a
                  href="#products"
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md text-base font-medium shadow-md">
                  Shop Cattle Products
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
              onClick={() => setActiveTab("cattle")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "cattle"
                  ? "border-green-500 text-green-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}>
              Our Cattle
            </button>
            <button
              onClick={() => setActiveTab("grazing")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "grazing"
                  ? "border-green-500 text-green-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}>
              Grazing System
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
                Regenerative Cattle Ranching
              </h2>
              <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
                Our holistic approach to cattle ranching improves soil health,
                sequester carbon, and produces superior dairy and beef products.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Grass-Fed Excellence
                </h3>
                <p className="text-gray-600 mb-4">
                  Our cattle spend their entire lives on pasture, never confined
                  to feedlots. This natural lifestyle produces healthier animals
                  and more nutritious products.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-green-500 mr-2"></i>
                    100% grass-fed and grass-finished
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-green-500 mr-2"></i>
                    No growth hormones or antibiotics
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-green-500 mr-2"></i>
                    Rotational grazing system
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-green-500 mr-2"></i>
                    Stress-free environment
                  </li>
                </ul>
              </div>
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img
                  src="/images/grazing-cattle.jpg"
                  alt="Cattle grazing on lush pasture"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900">
                  Ranch Statistics
                </h3>
              </div>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">120</div>
                  <div className="text-gray-600">Head of Cattle</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">300</div>
                  <div className="text-gray-600">Acres of Pasture</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">800+</div>
                  <div className="text-gray-600">Liters Milk Daily</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">25</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Our Cattle Tab */}
        {activeTab === "cattle" && (
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900">
                Our Cattle Breeds
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                We raise carefully selected breeds known for their adaptability,
                productivity, and gentle nature.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {cattleTypes.map((animal) => (
                <div
                  key={animal.id}
                  className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transform transition-transform hover:scale-105"
                  onClick={() => setSelectedAnimal(animal)}>
                  <div className="h-48 overflow-hidden">
                    <img
                      src={animal.image}
                      alt={animal.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {animal.name}
                    </h3>
                    <p className="text-gray-600 mb-4">{animal.description}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Milk Production:</span>
                        <span className="font-medium">{animal.milkPerDay}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Temperament:</span>
                        <span className="font-medium">
                          {animal.temperament}
                        </span>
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

        {/* Grazing System Tab */}
        {activeTab === "grazing" && (
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900">
                Rotational Grazing System
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Our regenerative grazing practices heal the land while producing
                healthier cattle and superior products.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  How It Works
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-green-600 font-bold text-sm">
                        1
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">
                        Intensive Grazing
                      </h4>
                      <p className="text-gray-600">
                        High density grazing for short periods
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-green-600 font-bold text-sm">
                        2
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Move & Rest</h4>
                      <p className="text-gray-600">
                        Cattle moved to fresh paddock, land rests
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
                      <h4 className="font-medium text-gray-900">Recovery</h4>
                      <p className="text-gray-600">
                        Grass regrows stronger with deeper roots
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-green-600 font-bold text-sm">
                        4
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">
                        Cycle Repeats
                      </h4>
                      <p className="text-gray-600">
                        Return when grass is fully recovered
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Environmental Benefits
                </h3>
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h4 className="font-bold text-gray-900 mb-2">
                      Carbon Sequestration
                    </h4>
                    <p className="text-gray-600">
                      Proper grazing increases soil carbon storage, helping
                      combat climate change.
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h4 className="font-bold text-gray-900 mb-2">
                      Soil Health
                    </h4>
                    <p className="text-gray-600">
                      Animal impact stimulates grass growth and improves soil
                      structure and fertility.
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h4 className="font-bold text-gray-900 mb-2">
                      Water Cycle
                    </h4>
                    <p className="text-gray-600">
                      Healthy grasslands increase water infiltration and reduce
                      erosion.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Grazing Schedule
                </h3>
                <p className="text-gray-600 mb-6">
                  Our 300 acres are divided into 20 paddocks, with cattle
                  spending 3-7 days per paddock depending on grass growth and
                  weather conditions.
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-bold text-green-600">Spring</h4>
                    <p className="text-gray-600">
                      Fast rotation - 3-4 days per paddock
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-bold text-green-600">Summer</h4>
                    <p className="text-gray-600">
                      Moderate rotation - 5-6 days per paddock
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-bold text-green-600">Winter</h4>
                    <p className="text-gray-600">
                      Slow rotation - 7+ days per paddock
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
                Premium Cattle Products
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                From our grass-fed cattle to your table - pure, natural, and
                incredibly nutritious.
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
                  Bulk Orders & Subscriptions
                </h3>
                <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                  Save money and ensure fresh supply with our bulk pricing and
                  weekly delivery subscriptions. Perfect for families and
                  restaurants.
                </p>
                <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto mb-6">
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-bold text-green-600 mb-2">
                      Weekly Milk Delivery
                    </h4>
                    <p className="text-gray-600">
                      Fresh milk delivered to your door every week
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-bold text-green-600 mb-2">
                      Bulk Beef Orders
                    </h4>
                    <p className="text-gray-600">
                      Quarter, half, or whole beef processing
                    </p>
                  </div>
                </div>
                <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md text-base font-medium shadow-md">
                  Set Up Subscription
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Animal Details Modal */}
      {selectedAnimal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-gray-900">
                  {selectedAnimal.name}
                </h3>
                <button
                  onClick={() => setSelectedAnimal(null)}
                  className="text-gray-400 hover:text-gray-600">
                  <i className="fas fa-times text-xl"></i>
                </button>
              </div>
              <img
                src={selectedAnimal.image}
                alt={selectedAnimal.name}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <p className="text-gray-600 mb-4">{selectedAnimal.description}</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900">
                    Milk Production
                  </h4>
                  <p className="text-gray-600">{selectedAnimal.milkPerDay}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900">Temperament</h4>
                  <p className="text-gray-600">{selectedAnimal.temperament}</p>
                </div>
              </div>
              <div className="mt-4 bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Specialty</h4>
                <p className="text-gray-600">{selectedAnimal.specialty}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Section */}
      <div className="py-16 bg-green-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4">
            Experience the Difference of Grass-Fed
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Taste the superior quality of our grass-fed dairy and beef products.
            Contact us to place an order or arrange a ranch visit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-700 px-6 py-3 rounded-md font-medium hover:bg-gray-100 transition duration-300">
              Call (555) 123-4567
            </button>
            <button className="bg-green-600 text-white px-6 py-3 rounded-md font-medium hover:bg-green-800 transition duration-300">
              Schedule Visit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CattlePage;
