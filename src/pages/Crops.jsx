import React, { useState } from "react";

const CropsPage = () => {
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedSeason, setSelectedSeason] = useState("all");

  const cropTypes = [
    {
      id: 1,
      name: "Maize (Corn)",
      image: "/images/maize-field.jpg",
      description: "Our heritage variety maize grown using traditional methods",
      season: "Long rains",
      harvestTime: "July-August",
      specialty: "High protein content",
      nutrients: "Carbohydrates, Vitamin B6, Thiamine",
    },
    {
      id: 2,
      name: "Beans",
      image: "/images/bean-field.jpg",
      description: "Multiple varieties including kidney beans and black beans",
      season: "Both seasons",
      harvestTime: "June & December",
      specialty: "Nitrogen fixing crop",
      nutrients: "Protein, Fiber, Folate, Iron",
    },
    {
      id: 3,
      name: "Sweet Potatoes",
      image: "/images/sweet-potato.jpg",
      description: "Orange-fleshed varieties rich in beta-carotene",
      season: "Year-round",
      harvestTime: "Continuous",
      specialty: "Drought resistant",
      nutrients: "Vitamin A, Fiber, Potassium",
    },
    {
      id: 4,
      name: "Kale (Sukuma Wiki)",
      image: "/images/kale-field.jpg",
      description: "Traditional leafy green grown organically",
      season: "Year-round",
      harvestTime: "Continuous",
      specialty: "High in vitamins",
      nutrients: "Vitamin K, Vitamin C, Calcium",
    },
    {
      id: 5,
      name: "Tomatoes",
      image: "/images/tomato-field.jpg",
      description: "Both greenhouse and open-field varieties",
      season: "Dry season",
      harvestTime: "June-September",
      specialty: "Disease resistant",
      nutrients: "Lycopene, Vitamin C, Potassium",
    },
    {
      id: 6,
      name: "Carrots",
      image: "/images/carrot-field.jpg",
      description: "Rainbow varieties in different colors",
      season: "Cool season",
      harvestTime: "May-July",
      specialty: "High carotene",
      nutrients: "Beta-carotene, Fiber, Vitamin K",
    },
  ];

  const products = [
    {
      id: 1,
      name: "Fresh Maize",
      price: "Ksh 60",
      unit: "kg",
      image: "/images/fresh-maize.jpg",
      description: "Sweet, tender maize harvested daily",
      season: "long-rains",
      inStock: true,
    },
    {
      id: 2,
      name: "Organic Beans",
      price: "Ksh 120",
      unit: "kg",
      image: "/images/beans.jpg",
      description: "Protein-rich beans, multiple varieties",
      season: "both",
      inStock: true,
    },
    {
      id: 3,
      name: "Sweet Potatoes",
      price: "Ksh 80",
      unit: "kg",
      image: "/images/sweet-potatoes.jpg",
      description: "Orange-fleshed, vitamin A rich",
      season: "year-round",
      inStock: true,
    },
    {
      id: 4,
      name: "Fresh Kale Bundle",
      price: "Ksh 20",
      unit: "bunch",
      image: "/images/kale-bunch.jpg",
      description: "Crisp, fresh sukuma wiki",
      season: "year-round",
      inStock: true,
    },
    {
      id: 5,
      name: "Ripe Tomatoes",
      price: "Ksh 100",
      unit: "kg",
      image: "/images/ripe-tomatoes.jpg",
      description: "Juicy, vine-ripened tomatoes",
      season: "dry",
      inStock: false,
    },
    {
      id: 6,
      name: "Rainbow Carrots",
      price: "Ksh 90",
      unit: "kg",
      image: "/images/rainbow-carrots.jpg",
      description: "Colorful, crunchy carrots",
      season: "cool",
      inStock: true,
    },
  ];

  const filteredProducts =
    selectedSeason === "all"
      ? products
      : products.filter((product) => product.season === selectedSeason);

  const handleOrderNow = (product) => {
    alert(`Order placed for: ${product.name}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Hero Section */}
      <div className="relative overflow-hidden h-[600px]">
        <img
          src="/images/crop-fields-hero.jpg"
          alt="Diverse crop fields"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 to-transparent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
            <div className="flex flex-col justify-center h-full max-w-2xl">
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
                <span className="block">Organic Crop</span>
                <span className="block text-green-400">Production</span>
              </h1>
              <p className="mt-6 text-xl text-gray-300 max-w-3xl">
                From traditional staples to nutritious vegetables, our diverse
                crop fields provide fresh, healthy produce year-round using
                sustainable methods.
              </p>
              <div className="mt-8">
                <a
                  href="#products"
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md text-base font-medium shadow-md">
                  Shop Fresh Produce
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
              onClick={() => setActiveTab("crops")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "crops"
                  ? "border-green-500 text-green-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}>
              Our Crops
            </button>
            <button
              onClick={() => setActiveTab("methods")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "methods"
                  ? "border-green-500 text-green-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}>
              Farming Methods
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
                Diversified Crop Production
              </h2>
              <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
                Our integrated farming system grows a variety of crops that work
                together to improve soil health and provide nutritious food
                year-round.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Seasonal Growing Calendar
                </h3>
                <p className="text-gray-600 mb-4">
                  We follow Kenya's natural rainfall patterns, planting
                  different crops during optimal seasons to maximize yield and
                  quality.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">
                      Long Rains (March-July): Maize, Beans
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-orange-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">
                      Dry Season (June-October): Tomatoes, Irrigation crops
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-green-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">
                      Short Rains (October-December): Beans, Vegetables
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-purple-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">
                      Year-round: Kale, Sweet Potatoes
                    </span>
                  </div>
                </div>
              </div>
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img
                  src="/images/crop-calendar.jpg"
                  alt="Seasonal crop calendar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900">
                  Farm Production
                </h3>
              </div>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">150</div>
                  <div className="text-gray-600">Acres Under Cultivation</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">12+</div>
                  <div className="text-gray-600">Crop Varieties</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">500+</div>
                  <div className="text-gray-600">Tonnes Annual Yield</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">100%</div>
                  <div className="text-gray-600">Organic Methods</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Our Crops Tab */}
        {activeTab === "crops" && (
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900">
                Our Crop Varieties
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Traditional and modern varieties selected for nutrition, flavor,
                and adaptability to local conditions.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {cropTypes.map((crop) => (
                <div
                  key={crop.id}
                  className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transform transition-transform hover:scale-105"
                  onClick={() => setSelectedCrop(crop)}>
                  <div className="h-48 overflow-hidden">
                    <img
                      src={crop.image}
                      alt={crop.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {crop.name}
                    </h3>
                    <p className="text-gray-600 mb-4">{crop.description}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Season:</span>
                        <span className="font-medium">{crop.season}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Harvest:</span>
                        <span className="font-medium">{crop.harvestTime}</span>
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

        {/* Farming Methods Tab */}
        {activeTab === "methods" && (
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900">
                Sustainable Farming Methods
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Our organic practices build soil health, conserve water, and
                produce nutritious crops without chemicals.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Crop Rotation System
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
                        Legumes First
                      </h4>
                      <p className="text-gray-600">
                        Beans fix nitrogen in soil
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
                      <h4 className="font-medium text-gray-900">
                        Heavy Feeders
                      </h4>
                      <p className="text-gray-600">
                        Maize utilizes rich nitrogen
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
                      <h4 className="font-medium text-gray-900">Root Crops</h4>
                      <p className="text-gray-600">
                        Sweet potatoes break up soil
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
                        Green Manure
                      </h4>
                      <p className="text-gray-600">Cover crops restore soil</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Organic Practices
                </h3>
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h4 className="font-bold text-gray-900 mb-2">Composting</h4>
                    <p className="text-gray-600">
                      Farm waste and livestock manure create rich compost that
                      feeds our soil naturally.
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h4 className="font-bold text-gray-900 mb-2">
                      Biological Pest Control
                    </h4>
                    <p className="text-gray-600">
                      Beneficial insects, companion planting, and natural
                      remedies control pests without chemicals.
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h4 className="font-bold text-gray-900 mb-2">
                      Water Conservation
                    </h4>
                    <p className="text-gray-600">
                      Drip irrigation, mulching, and rainwater harvesting
                      maximize water efficiency.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-8">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900">
                  Soil Health Indicators
                </h3>
                <p className="text-gray-600">
                  Our organic methods have improved soil quality over the years
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white p-6 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-600">85%</div>
                  <div className="text-gray-600">Organic Matter Increase</div>
                </div>
                <div className="bg-white p-6 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-600">60%</div>
                  <div className="text-gray-600">
                    Water Retention Improvement
                  </div>
                </div>
                <div className="bg-white p-6 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-600">0</div>
                  <div className="text-gray-600">Chemical Inputs Used</div>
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
                Fresh Crop Produce
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Harvest-fresh vegetables and grains, picked at peak ripeness for
                maximum nutrition and flavor.
              </p>
            </div>

            {/* Season Filter */}
            <div className="flex justify-center">
              <div className="inline-flex rounded-md shadow-sm">
                <button
                  onClick={() => setSelectedSeason("all")}
                  className={`px-5 py-2 text-sm font-medium rounded-l-lg border cursor-pointer ${
                    selectedSeason === "all"
                      ? "text-white bg-green-600 border-green-600 hover:bg-green-700"
                      : "text-gray-700 bg-white border-gray-300 hover:bg-gray-100"
                  }`}>
                  All Seasons
                </button>
                <button
                  onClick={() => setSelectedSeason("year-round")}
                  className={`px-5 py-2 text-sm font-medium border-t border-b border-r cursor-pointer ${
                    selectedSeason === "year-round"
                      ? "text-white bg-green-600 border-green-600 hover:bg-green-700"
                      : "text-gray-700 bg-white border-gray-300 hover:bg-gray-100"
                  }`}>
                  Year Round
                </button>
                <button
                  onClick={() => setSelectedSeason("long-rains")}
                  className={`px-5 py-2 text-sm font-medium border-t border-b border-r cursor-pointer ${
                    selectedSeason === "long-rains"
                      ? "text-white bg-green-600 border-green-600 hover:bg-green-700"
                      : "text-gray-700 bg-white border-gray-300 hover:bg-gray-100"
                  }`}>
                  Long Rains
                </button>
                <button
                  onClick={() => setSelectedSeason("dry")}
                  className={`px-5 py-2 text-sm font-medium border-t border-b border-r rounded-r-lg cursor-pointer ${
                    selectedSeason === "dry"
                      ? "text-white bg-green-600 border-green-600 hover:bg-green-700"
                      : "text-gray-700 bg-white border-gray-300 hover:bg-gray-100"
                  }`}>
                  Dry Season
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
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
                        {product.inStock ? "Available" : "Out of Season"}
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
                        {product.inStock ? "Order Now" : "Out of Season"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-green-50 rounded-lg p-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Community Supported Agriculture (CSA)
                </h3>
                <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                  Join our CSA program for weekly boxes of seasonal produce.
                  Support sustainable farming while enjoying the freshest
                  vegetables.
                </p>
                <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto mb-6">
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-bold text-green-600 mb-2">
                      Weekly Veggie Box
                    </h4>
                    <p className="text-gray-600">
                      8-10 seasonal vegetables, Ksh 800/week
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-bold text-green-600 mb-2">
                      Family Share
                    </h4>
                    <p className="text-gray-600">
                      12-15 varieties, Ksh 1,200/week
                    </p>
                  </div>
                </div>
                <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md text-base font-medium shadow-md">
                  Join CSA Program
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Crop Details Modal */}
      {selectedCrop && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-gray-900">
                  {selectedCrop.name}
                </h3>
                <button
                  onClick={() => setSelectedCrop(null)}
                  className="text-gray-400 hover:text-gray-600">
                  <i className="fas fa-times text-xl"></i>
                </button>
              </div>
              <img
                src={selectedCrop.image}
                alt={selectedCrop.name}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <p className="text-gray-600 mb-4">{selectedCrop.description}</p>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900">
                    Growing Season
                  </h4>
                  <p className="text-gray-600">{selectedCrop.season}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900">Harvest Time</h4>
                  <p className="text-gray-600">{selectedCrop.harvestTime}</p>
                </div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">
                  Key Nutrients
                </h4>
                <p className="text-gray-600">{selectedCrop.nutrients}</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">
                  Farm Specialty
                </h4>
                <p className="text-gray-600">{selectedCrop.specialty}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Section */}
      <div className="py-16 bg-green-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4">
            Fresh from Field to Table
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Experience the difference of truly fresh, organically grown produce.
            Place your order today or visit our farm stand.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-700 px-6 py-3 rounded-md font-medium hover:bg-gray-100 transition duration-300">
              Call (555) 123-4567
            </button>
            <button className="bg-green-600 text-white px-6 py-3 rounded-md font-medium hover:bg-green-800 transition duration-300">
              Visit Farm Stand
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropsPage;
