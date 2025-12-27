"use client";

import { useState } from "react";

export default function Page() {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data
  const recentOrders = [
    { id: "ORD-001", medicine: "Paracetamol 500mg", status: "Delivered", date: "Dec 25, 2025", amount: "$12.50" },
    { id: "ORD-002", medicine: "Amoxicillin 250mg", status: "In Transit", date: "Dec 27, 2025", amount: "$28.00" },
    { id: "ORD-003", medicine: "Vitamin D3", status: "Processing", date: "Dec 27, 2025", amount: "$15.75" },
  ];

  const popularMedicines = [
    { name: "Paracetamol", price: "$12.50", stock: "In Stock", image: "💊" },
    { name: "Ibuprofen", price: "$18.00", stock: "In Stock", image: "💊" },
    { name: "Amoxicillin", price: "$28.00", stock: "In Stock", image: "💊" },
    { name: "Vitamin C", price: "$10.99", stock: "In Stock", image: "💊" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
                medExpress
              </span>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-600 hover:text-blue-600">
                <span className="text-2xl">🔔</span>
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">U</span>
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-semibold text-gray-900">User Name</p>
                  <p className="text-xs text-gray-500">user@email.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back!</h1>
          <p className="text-gray-600">Here's what's happening with your orders today.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Orders</p>
                <p className="text-2xl font-bold text-gray-900">24</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">📦</span>
              </div>
            </div>
            <p className="text-xs text-green-600 mt-2">+12% from last month</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Orders</p>
                <p className="text-2xl font-bold text-gray-900">3</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🚚</span>
              </div>
            </div>
            <p className="text-xs text-blue-600 mt-2">2 in transit</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Spent</p>
                <p className="text-2xl font-bold text-gray-900">$428</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">💰</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">This month</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Saved Amount</p>
                <p className="text-2xl font-bold text-gray-900">$52</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🎁</span>
              </div>
            </div>
            <p className="text-xs text-green-600 mt-2">With discounts</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex gap-8 px-6">
              <button
                onClick={() => setActiveTab("overview")}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition ${
                  activeTab === "overview"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab("orders")}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition ${
                  activeTab === "orders"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                My Orders
              </button>
              <button
                onClick={() => setActiveTab("medicines")}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition ${
                  activeTab === "medicines"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Browse Medicines
              </button>
              <button
                onClick={() => setActiveTab("prescriptions")}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition ${
                  activeTab === "prescriptions"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Prescriptions
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Orders</h3>
                  <div className="space-y-3">
                    {recentOrders.map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-green-400 rounded-lg flex items-center justify-center">
                            <span className="text-2xl">💊</span>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{order.medicine}</p>
                            <p className="text-sm text-gray-500">Order ID: {order.id}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">{order.amount}</p>
                          <p className="text-sm text-gray-500">{order.date}</p>
                        </div>
                        <div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              order.status === "Delivered"
                                ? "bg-green-100 text-green-700"
                                : order.status === "In Transit"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg hover:shadow-md transition text-left">
                      <span className="text-3xl mb-2 block">📋</span>
                      <p className="font-semibold text-gray-900">Upload Prescription</p>
                      <p className="text-sm text-gray-600">Get medicines from prescription</p>
                    </button>
                    <button className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg hover:shadow-md transition text-left">
                      <span className="text-3xl mb-2 block">🔄</span>
                      <p className="font-semibold text-gray-900">Reorder</p>
                      <p className="text-sm text-gray-600">Order previous medicines again</p>
                    </button>
                    <button className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg hover:shadow-md transition text-left">
                      <span className="text-3xl mb-2 block">🩺</span>
                      <p className="font-semibold text-gray-900">Consult Doctor</p>
                      <p className="text-sm text-gray-600">Talk to healthcare professionals</p>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "orders" && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-gray-900">All Orders</h3>
                  <div className="flex gap-2">
                    <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
                      <option>All Status</option>
                      <option>Processing</option>
                      <option>In Transit</option>
                      <option>Delivered</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-3">
                  {recentOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-green-400 rounded-lg flex items-center justify-center">
                          <span className="text-2xl">💊</span>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{order.medicine}</p>
                          <p className="text-sm text-gray-500">Order ID: {order.id} • {order.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <p className="font-semibold text-gray-900">{order.amount}</p>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            order.status === "Delivered"
                              ? "bg-green-100 text-green-700"
                              : order.status === "In Transit"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {order.status}
                        </span>
                        <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "medicines" && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-gray-900">Browse Medicines</h3>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Search medicines..."
                      className="px-4 py-2 border border-gray-300 rounded-lg text-sm w-64"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {popularMedicines.map((medicine, index) => (
                    <div
                      key={index}
                      className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-lg transition"
                    >
                      <div className="w-full h-32 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center mb-4">
                        <span className="text-6xl">{medicine.image}</span>
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-1">{medicine.name}</h4>
                      <p className="text-sm text-green-600 mb-2">{medicine.stock}</p>
                      <div className="flex items-center justify-between">
                        <p className="text-lg font-bold text-gray-900">{medicine.price}</p>
                        <button className="bg-gradient-to-r from-blue-600 to-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-md transition">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "prescriptions" && (
              <div>
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📋</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Upload Your Prescription</h3>
                  <p className="text-gray-600 mb-6">
                    Upload a photo or PDF of your prescription to get your medicines
                  </p>
                  <div className="max-w-md mx-auto">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 hover:border-blue-400 transition cursor-pointer">
                      <input type="file" className="hidden" id="prescription" accept="image/*,.pdf" />
                      <label htmlFor="prescription" className="cursor-pointer">
                        <div className="text-4xl mb-3">📤</div>
                        <p className="font-medium text-gray-900">Click to upload prescription</p>
                        <p className="text-sm text-gray-500">or drag and drop</p>
                        <p className="text-xs text-gray-400 mt-2">PNG, JPG or PDF (max. 5MB)</p>
                      </label>
                    </div>
                    <button className="mt-4 w-full bg-gradient-to-r from-blue-600 to-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition">
                      Upload & Continue
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Special Offers */}
        <div className="bg-gradient-to-r from-blue-600 to-green-500 rounded-xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-2">Special Offer: 20% Off!</h3>
              <p className="text-white/90 mb-4">Get 20% off on your first order. Use code: FIRST20</p>
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition">
                Shop Now
              </button>
            </div>
            <div className="text-8xl">🎉</div>
          </div>
        </div>
      </div>
    </div>
  );
}
