import { Leaf, Droplets, Recycle, Sun, Wind, Globe } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const SustainableAgriculture = () => {
  const practices = [
    {
      icon: Droplets,
      title: "Water Conservation",
      description:
        "Advanced irrigation systems and rainwater harvesting to minimize water usage while maximizing crop yield.",
      benefits: [
        "50% less water usage",
        "Improved soil moisture",
        "Reduced environmental impact",
      ],
    },
    {
      icon: Recycle,
      title: "Organic Composting",
      description:
        "Converting farm waste into nutrient-rich compost to enhance soil fertility naturally.",
      benefits: [
        "Zero chemical fertilizers",
        "Improved soil health",
        "Waste reduction",
      ],
    },
    {
      icon: Sun,
      title: "Solar-Powered Operations",
      description:
        "Renewable energy systems powering irrigation, processing, and storage facilities.",
      benefits: [
        "100% renewable energy",
        "Reduced carbon footprint",
        "Lower operational costs",
      ],
    },
    {
      icon: Wind,
      title: "Crop Rotation",
      description:
        "Strategic crop rotation to maintain soil health and prevent pest buildup naturally.",
      benefits: [
        "Enhanced soil fertility",
        "Natural pest control",
        "Increased biodiversity",
      ],
    },
    {
      icon: Globe,
      title: "Carbon Sequestration",
      description:
        "Cover crops and agroforestry practices that capture and store atmospheric carbon.",
      benefits: [
        "Climate positive farming",
        "Improved air quality",
        "Ecosystem restoration",
      ],
    },
    {
      icon: Leaf,
      title: "Biodiversity Protection",
      description:
        "Creating habitats for beneficial insects, birds, and wildlife on our farmland.",
      benefits: ["Natural pollination", "Pest management", "Ecosystem balance"],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-emerald-600" />
              <span className="text-2xl font-bold text-emerald-800">
                GreenFarm
              </span>
            </Link>
            <div className="flex items-center space-x-6">
              <Link
                to="/"
                className="text-gray-600 hover:text-emerald-600 transition-colors">
                Home
              </Link>
              <Link
                to="/products"
                className="text-gray-600 hover:text-emerald-600 transition-colors">
                Products
              </Link>
              <Link
                to="/about"
                className="text-gray-600 hover:text-emerald-600 transition-colors">
                About
              </Link>
              <Link
                to="/contact"
                className="text-gray-600 hover:text-emerald-600 transition-colors">
                Contact
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Sustainable Agriculture</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Leading the way in environmentally responsible farming practices
            that protect our planet while producing the highest quality crops
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              100% Organic
            </Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Carbon Neutral
            </Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Water Efficient
            </Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Biodiversity Focused
            </Badge>
          </div>
        </div>
      </section>

      {/* Sustainable Practices */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-emerald-800 mb-4">
              Our Sustainable Practices
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We've implemented cutting-edge sustainable farming techniques that
              benefit both the environment and our community
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {practices.map((practice, index) => {
              const IconComponent = practice.icon;
              return (
                <Card
                  key={index}
                  className="border-emerald-200 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-to-r from-emerald-100 to-green-100 rounded-full flex items-center justify-center mb-4">
                      <IconComponent className="h-8 w-8 text-emerald-600" />
                    </div>
                    <CardTitle className="text-emerald-800">
                      {practice.title}
                    </CardTitle>
                    <CardDescription>{practice.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {practice.benefits.map((benefit, i) => (
                        <li
                          key={i}
                          className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-20 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-emerald-800 mb-16">
            Our Environmental Impact
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="text-3xl font-bold text-emerald-600 mb-2">
                50%
              </div>
              <div className="text-gray-600">Water Usage Reduction</div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="text-3xl font-bold text-emerald-600 mb-2">0</div>
              <div className="text-gray-600">Chemical Pesticides Used</div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="text-3xl font-bold text-emerald-600 mb-2">
                200+
              </div>
              <div className="text-gray-600">Tons CO2 Sequestered</div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="text-3xl font-bold text-emerald-600 mb-2">
                95%
              </div>
              <div className="text-gray-600">Renewable Energy Usage</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-emerald-800 mb-6">
            Join Our Sustainable Journey
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Learn more about our farming practices and discover how you can
            support sustainable agriculture
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link to="/visit">Schedule Farm Tour</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/products">View Our Products</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SustainableAgriculture;
