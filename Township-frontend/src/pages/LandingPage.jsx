import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, CheckCircle, Users, BarChart3, Shield, ArrowRight } from "lucide-react";

const LandingPage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-linear-to-br from-white via-blue-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-blue-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-linear-to-br from-blue-600 to-red-600 rounded-lg flex items-center justify-center hover:scale-110 transition-transform">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <span className="text-2xl font-bold bg-linear-to-r from-blue-600 to-red-600 bg-clip-text text-transparent">
                Township
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a
                href="#features"
                className="text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium"
              >
                Features
              </a>
              <a
                href="#benefits"
                className="text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium"
              >
                Benefits
              </a>
              <a
                href="#contact"
                className="text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium"
              >
                Contact
              </a>
            </nav>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Link
                to="/login"
                className="px-6 py-2 text-blue-600 border-2 border-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-6 py-2 bg-linear-to-r from-blue-600 to-red-600 text-white rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                Register
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 hover:bg-blue-100 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-blue-600" />
              ) : (
                <Menu className="w-6 h-6 text-blue-600" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-4 animate-slideDown">
              <a
                href="#features"
                className="block text-gray-700 hover:text-blue-600 font-medium py-2"
              >
                Features
              </a>
              <a
                href="#benefits"
                className="block text-gray-700 hover:text-blue-600 font-medium py-2"
              >
                Benefits
              </a>
              <a
                href="#contact"
                className="block text-gray-700 hover:text-blue-600 font-medium py-2"
              >
                Contact
              </a>
              <div className="flex flex-col space-y-2 pt-4 border-t">
                <Link
                  to="/login"
                  className="px-6 py-2 text-center text-blue-600 border-2 border-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-2 text-center bg-linear-to-r from-blue-600 to-red-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Register
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fadeInUp">
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Manage Your{" "}
                <span className="bg-linear-to-r from-blue-600 to-red-600 bg-clip-text text-transparent animate-shimmer">
                  Township Community
                </span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                A comprehensive management system for employee records, electricity usage, and
                deductions. Streamline your township operations with professional tools designed
                for efficiency.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-4 bg-linear-to-r from-blue-600 to-red-600 text-white rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 group"
              >
                Get Started
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300"
              >
                Sign In
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-col sm:flex-row gap-8 pt-8 border-t border-blue-200">
              <div>
                <div className="text-3xl font-bold text-blue-600">100+</div>
                <p className="text-gray-600">Active Users</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600">50+</div>
                <p className="text-gray-600">Townships</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600">99.9%</div>
                <p className="text-gray-600">Uptime</p>
              </div>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="hidden md:block animate-float">
            <div className="relative">
              <div className="absolute inset-0 bg-linear-to-r from-blue-400 to-red-400 rounded-3xl blur-3xl opacity-20"></div>
              <div className="relative bg-white rounded-3xl p-8 shadow-xl border border-blue-100">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                    <Users className="w-8 h-8 text-blue-600" />
                    <div>
                      <p className="font-semibold text-gray-900">Employee Management</p>
                      <p className="text-sm text-gray-600">Track all employees</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-red-50 rounded-lg hover:bg-red-100 transition-colors">
                    <BarChart3 className="w-8 h-8 text-red-600" />
                    <div>
                      <p className="font-semibold text-gray-900">Usage Tracking</p>
                      <p className="text-sm text-gray-600">Monitor electricity usage</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                    <Shield className="w-8 h-8 text-blue-600" />
                    <div>
                      <p className="font-semibold text-gray-900">Secure & Reliable</p>
                      <p className="text-sm text-gray-600">Bank-level security</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 animate-slideUp">
            Powerful <span className="text-blue-600">Features</span>
          </h2>
          <p className="text-xl text-gray-600">Everything you need to manage your township</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Employee Database",
              description: "Comprehensive employee records with detailed information",
              icon: Users,
            },
            {
              title: "Electricity Management",
              description: "Track and monitor electricity consumption and costs",
              icon: BarChart3,
            },
            {
              title: "Deduction System",
              description: "Manage deductions with automated calculations",
              icon: CheckCircle,
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="p-8 bg-white rounded-2xl border border-blue-100 hover:border-blue-300 hover:shadow-xl transition-all duration-300 group animate-fadeInUp"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <feature.icon className="w-12 h-12 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-linear-to-r from-blue-600 to-red-600 rounded-3xl p-12 md:p-16 text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 animate-slideUp">Why Choose Township?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              "Real-time data synchronization",
              "User-friendly interface",
              "Advanced reporting tools",
              "24/7 Support",
              "Mobile responsive design",
              "Secure data encryption",
            ].map((benefit, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CheckCircle className="w-6 h-6 shrink-0 mt-1 animate-pulse" />
                <span className="text-lg font-medium">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-6 animate-slideUp">
          Ready to Get Started?
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Join hundreds of townships already using our platform to streamline their operations
        </p>
        <Link
          to="/register"
          className="inline-flex items-center px-8 py-4 bg-linear-to-r from-blue-600 to-red-600 text-white rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 group"
        >
          Create Your Account
          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-linear-to-br from-blue-600 to-red-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">T</span>
                </div>
                <span className="text-lg font-bold text-white">Township</span>
              </div>
              <p className="text-sm">
                Professional township management system for modern communities.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-semibold mb-4" id="contact">
                Contact
              </h4>
              <ul className="space-y-2 text-sm">
                <li>Email: info@township.com</li>
                <li>Phone: +1 234 567 8900</li>
                <li>Address: Kanpur ,Uttar Pradesh</li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>
              &copy; 2026 Township Management System. All rights reserved. | Privacy Policy |
              Terms of Service
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

