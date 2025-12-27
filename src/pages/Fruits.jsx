import React, { useState } from "react";

const OrchardsPage = () => {
  const [selectedFruit, setSelectedFruit] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedSeason, setSelectedSeason] = useState("all");

  const fruitTypes = [
    {
      id: 1,
      name: "Mangoes",
      image: "/images/mango-orchard.jpg",
      description:
        "Premium Kenyan mangoes including Tommy Atkins and Apple varieties",
      season: "December - March",
      harvestTime: "December-March",
      specialty: "Export quality fruit",
      nutrients: "Vitamin C, Vitamin A, Fiber, Antioxidants",
    },
    {
      id: 2,
      name: "Avocados",
      image: "/images/avocado-orchard.jpg",
      description: "Hass and Fuerte varieties grown on terraced hillsides",
      season: "March - September",
      harvestTime: "March-September",
      specialty: "High oil content",
      nutrients: "Healthy Fats, Potassium, Folate, Vitamin K",
    },
    {
      id: 3,
      name: "Citrus Fruits",
      image: "/images/citrus-orchard.jpg",
      description: "Oranges, lemons, and tangerines in integrated groves",
      season: "Year-round",
      harvestTime: "Peak June-August",
      specialty: "High vitamin C",
      nutrients: "Vitamin C, Folate, Potassium, Flavonoids",
    },
    {
      id: 4,
      name: "Bananas",
      image: "/images/banana-plantation.jpg",
      description: "Sweet bananas and cooking bananas (matoke) varieties",
      season: "Year-round",
      harvestTime: "Continuous",
      specialty: "Organic cultivation",
      nutrients: "Potassium, Vitamin B6, Fiber, Natural Sugars",
    },
    {
      id: 5,
      name: "Passion Fruits",
      image: "/images/passion-fruit-vine.jpg",
      description: "Purple and yellow varieties grown on trellises",
      season: "March - August",
      harvestTime: "March-August",
      specialty: "Intense flavor",
      nutrients: "Vitamin C, Vitamin A, Iron, Antioxidants",
    },
    {
      id: 6,
      name: "Tree Tomatoes",
      image: "/images/tree-tomato.jpg",
      description: "Tamarillo fruits rich in vitamins and minerals",
      season: "May - November",
      harvestTime: "May-November",
      specialty: "Unique tropical flavor",
      nutrients: "Vitamin C, Vitamin A, Potassium, Antioxidants",
    },
  ];

  const products = [
    {
      id: 1,
      name: "Fresh Mangoes",
      price: "Ksh 150",
      unit: "kg",
      image: "/images/fresh-mangoes.jpg",
      description: "Sweet, juicy mangoes at perfect ripeness",
      season: "summer",
      inStock: false,
    },
    {
      id: 2,
      name: "Premium Avocados",
      price: "Ksh 200",
      unit: "kg",
      image: "/images/fresh-avocados.jpg",
      description: "Creamy Hass avocados, perfect for export",
      season: "year-round",
      inStock: true,
    },
    {
      id: 3,
      name: "Mixed Citrus",
      price: "Ksh 80",
      unit: "kg",
      image: "/images/mixed-citrus.jpg",
      description: "Oranges, lemons, and tangerines mix",
      season: "year-round",
      inStock: true,
    },
    {
      id: 4,
      name: "Sweet Bananas",
      price: "Ksh 60",
      unit: "bunch",
      image: "/images/banana-bunch.jpg",
      description: "Naturally ripened sweet bananas",
      season: "year-round",
      inStock: true,
    },
    {
      id: 5,
      name: "Passion Fruits",
      price: "Ksh 300",
      unit: "kg",
      image: "/images/passion-fruits.jpg",
      description: "Aromatic purple passion fruits",
      season: "rainy",
      inStock: true,
    },
    {
      id: 6,
      name: "Tree Tomatoes",
      price: "Ksh 180",
      unit: "kg",
      image: "/images/tree-tomatoes.jpg",
      description: "Fresh tamarillo for juices and cooking",
      season: "cool",
      inStock: true,
    },
    {
      id: 7,
      name: "Fruit Basket",
      price: "Ksh 500",
      unit: "basket",
      image: "/images/fruit-basket.jpg",
      description: "Assorted seasonal fruits in eco-friendly basket",
      season: "year-round",
      inStock: true,
    },
    {
      id: 8,
      name: "Matoke (Green Bananas)",
      price: "Ksh 40",
      unit: "bunch",
      image: "/images/matoke.jpg",
      description: "Fresh cooking bananas for traditional meals",
      season: "year-round",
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
          src="/images/orchard-hero.jpg"
          alt="Fruit orchard landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-orange-900/70 to-transparent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
            <div className="flex flex-col justify-center h-full max-w-2xl">
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
                <span className="block">Premium Fruit</span>
                <span className="block text-orange-400">Orchards</span>
              </h1>
              <p className="mt-6 text-xl text-gray-300 max-w-3xl">
                From tropical mangoes to creamy avocados, our diverse orchards
                produce the finest fruits using sustainable growing practices
                year-round.
              </p>
              <div className="mt-8">
                <a
                  href="#products"
                  className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-md text-base font-medium shadow-md">
                  Shop Fresh Fruits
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
                  ? "border-orange-500 text-orange-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}>
              Overview
            </button>
            <button
              onClick={() => setActiveTab("fruits")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "fruits"
                  ? "border-orange-500 text-orange-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}>
              Our Fruits
            </button>
            <button
              onClick={() => setActiveTab("cultivation")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "cultivation"
                  ? "border-orange-500 text-orange-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}>
              Cultivation Methods
            </button>
            <button
              onClick={() => setActiveTab("products")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "products"
                  ? "border-orange-500 text-orange-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}>
              Fresh Fruits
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
                Tropical Fruit Paradise
              </h2>
              <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
                Our orchards span across varied microclimates, allowing us to
                grow a diverse selection of tropical and subtropical fruits
                throughout the year.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Harvest Seasons
                </h3>
                <p className="text-gray-600 mb-4">
                  Our fruit trees follow natural seasonal patterns, ensuring
                  peak flavor and nutritional content when harvested.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-red-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">
                      December-March: Mangoes, Peak Season
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-green-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">
                      March-September: Avocados, Prime Export
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-purple-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">
                      March-August: Passion Fruits, Intense Flavor
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-orange-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">
                      Year-round: Bananas, Citrus, Continuous Harvest
                    </span>
                  </div>
                </div>
              </div>
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img
                  src="/images/orchard-seasons.jpg"
                  alt="Seasonal fruit harvest calendar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="bg-orange-50 rounded-lg p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900">
                  Orchard Statistics
                </h3>
              </div>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">80</div>
                  <div className="text-gray-600">Acres of Orchards</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">
                    2,500+
                  </div>
                  <div className="text-gray-600">Mature Fruit Trees</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">15+</div>
                  <div className="text-gray-600">Fruit Varieties</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">300+</div>
                  <div className="text-gray-600">Tonnes Annual Yield</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Our Fruits Tab */}
        {activeTab === "fruits" && (
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900">
                Our Fruit Varieties
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Premium tropical and subtropical fruits selected for superior
                taste, nutrition, and market value.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {fruitTypes.map((fruit) => (
                <div
                  key={fruit.id}
                  className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transform transition-transform hover:scale-105"
                  onClick={() => setSelectedFruit(fruit)}>
                  <div className="h-48 overflow-hidden">
                    <img
                      src={fruit.image}
                      alt={fruit.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {fruit.name}
                    </h3>
                    <p className="text-gray-600 mb-4">{fruit.description}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Season:</span>
                        <span className="font-medium">{fruit.season}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Harvest:</span>
                        <span className="font-medium">{fruit.harvestTime}</span>
                      </div>
                    </div>
                    <div className="mt-4 text-center">
                      <button className="text-orange-600 hover:text-orange-500 font-medium">
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cultivation Methods Tab */}
        {activeTab === "cultivation" && (
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900">
                Sustainable Orchard Management
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Our fruit cultivation combines traditional knowledge with modern
                sustainable practices for optimal tree health and fruit quality.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Tree Care Cycle
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-orange-600 font-bold text-sm">
                        1
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">
                        Pruning & Training
                      </h4>
                      <p className="text-gray-600">
                        Annual pruning for optimal light and airflow
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-orange-600 font-bold text-sm">
                        2
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">
                        Organic Fertilization
                      </h4>
                      <p className="text-gray-600">
                        Compost and organic matter applications
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-orange-600 font-bold text-sm">
                        3
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">
                        Pest Management
                      </h4>
                      <p className="text-gray-600">
                        Beneficial insects and natural deterrents
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-orange-600 font-bold text-sm">
                        4
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">
                        Harvest Timing
                      </h4>
                      <p className="text-gray-600">
                        Peak ripeness for best flavor
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Sustainable Practices
                </h3>
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h4 className="font-bold text-gray-900 mb-2">
                      Water Management
                    </h4>
                    <p className="text-gray-600">
                      Drip irrigation systems and mulching conserve water while
                      maintaining optimal soil moisture for tree health.
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h4 className="font-bold text-gray-900 mb-2">
                      Integrated Pest Management
                    </h4>
                    <p className="text-gray-600">
                      Beneficial insects, pheromone traps, and organic sprays
                      protect fruits without chemical residues.
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h4 className="font-bold text-gray-900 mb-2">
                      Soil Health
                    </h4>
                    <p className="text-gray-600">
                      Regular composting, cover cropping between trees, and
                      mycorrhizal inoculation maintain fertile soils.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 rounded-lg p-8">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900">
                  Orchard Health Metrics
                </h3>
                <p className="text-gray-600">
                  Our sustainable practices have enhanced orchard productivity
                  and fruit quality
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white p-6 rounded-lg text-center">
                  <div className="text-2xl font-bold text-orange-600">95%</div>
                  <div className="text-gray-600">Tree Survival Rate</div>
                </div>
                <div className="bg-white p-6 rounded-lg text-center">
                  <div className="text-2xl font-bold text-orange-600">40%</div>
                  <div className="text-gray-600">Yield Increase (5 years)</div>
                </div>
                <div className="bg-white p-6 rounded-lg text-center">
                  <div className="text-2xl font-bold text-orange-600">Zero</div>
                  <div className="text-gray-600">Pesticide Residues</div>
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
                Fresh Orchard Fruits
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Tree-ripened fruits picked at peak maturity for maximum flavor,
                nutrition, and shelf life.
              </p>
            </div>

            {/* Season Filter */}
            <div className="flex justify-center">
              <div className="inline-flex rounded-md shadow-sm">
                <button
                  onClick={() => setSelectedSeason("all")}
                  className={`px-5 py-2 text-sm font-medium rounded-l-lg border cursor-pointer ${
                    selectedSeason === "all"
                      ? "text-white bg-orange-600 border-orange-600 hover:bg-orange-700"
                      : "text-gray-700 bg-white border-gray-300 hover:bg-gray-100"
                  }`}>
                  All Seasons
                </button>
                <button
                  onClick={() => setSelectedSeason("year-round")}
                  className={`px-5 py-2 text-sm font-medium border-t border-b border-r cursor-pointer ${
                    selectedSeason === "year-round"
                      ? "text-white bg-orange-600 border-orange-600 hover:bg-orange-700"
                      : "text-gray-700 bg-white border-gray-300 hover:bg-gray-100"
                  }`}>
                  Year Round
                </button>
                <button
                  onClick={() => setSelectedSeason("summer")}
                  className={`px-5 py-2 text-sm font-medium border-t border-b border-r cursor-pointer ${
                    selectedSeason === "summer"
                      ? "text-white bg-orange-600 border-orange-600 hover:bg-orange-700"
                      : "text-gray-700 bg-white border-gray-300 hover:bg-gray-100"
                  }`}>
                  Summer
                </button>
                <button
                  onClick={() => setSelectedSeason("rainy")}
                  className={`px-5 py-2 text-sm font-medium border-t border-b border-r rounded-r-lg cursor-pointer ${
                    selectedSeason === "rainy"
                      ? "text-white bg-orange-600 border-orange-600 hover:bg-orange-700"
                      : "text-gray-700 bg-white border-gray-300 hover:bg-gray-100"
                  }`}>
                  Rainy Season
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
                            ? "bg-orange-600 text-white hover:bg-orange-700 cursor-pointer"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}>
                        {product.inStock ? "Order Now" : "Out of Season"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-orange-50 rounded-lg p-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Farm-to-Table Fruit Subscription
                </h3>
                <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                  Subscribe to our weekly fruit boxes featuring the best
                  seasonal selections from our orchards. Always fresh, always
                  organic.
                </p>
                <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto mb-6">
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-bold text-orange-600 mb-2">
                      Tropical Mix Box
                    </h4>
                    <p className="text-gray-600">
                      5-7 seasonal tropical fruits, Ksh 1,200/week
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-bold text-orange-600 mb-2">
                      Premium Selection
                    </h4>
                    <p className="text-gray-600">
                      8-10 premium varieties, Ksh 1,800/week
                    </p>
                  </div>
                </div>
                <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-md text-base font-medium shadow-md">
                  Start Fruit Subscription
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Fruit Details Modal */}
      {selectedFruit && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-gray-900">
                  {selectedFruit.name}
                </h3>
                <button
                  onClick={() => setSelectedFruit(null)}
                  className="text-gray-400 hover:text-gray-600">
                  <i className="fas fa-times text-xl"></i>
                </button>
              </div>
              <img
                src={selectedFruit.image}
                alt={selectedFruit.name}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <p className="text-gray-600 mb-4">{selectedFruit.description}</p>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900">
                    Growing Season
                  </h4>
                  <p className="text-gray-600">{selectedFruit.season}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900">Harvest Time</h4>
                  <p className="text-gray-600">{selectedFruit.harvestTime}</p>
                </div>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">
                  Key Nutrients
                </h4>
                <p className="text-gray-600">{selectedFruit.nutrients}</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">
                  Our Specialty
                </h4>
                <p className="text-gray-600">{selectedFruit.specialty}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Section */}
      <div className="py-16 bg-orange-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4">
            From Tree to Your Table
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Experience the sweetness of tree-ripened fruits, harvested at peak
            perfection. Order fresh fruits today or visit our orchard store.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-orange-700 px-6 py-3 rounded-md font-medium hover:bg-gray-100 transition duration-300">
              Call (555) 123-4567
            </button>
            <button className="bg-orange-600 text-white px-6 py-3 rounded-md font-medium hover:bg-orange-800 transition duration-300">
              Visit Orchard Store
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrchardsPage;
