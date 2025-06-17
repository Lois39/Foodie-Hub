"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  Bell,
  MapPin,
  Star,
  Pizza,
  Coffee,
  Cake,
  Sandwich,
  IceCream,
  Cookie,
  ChefHat,
  Clock,
  Truck,
  Heart,
  Zap,
  Sparkles,
  Menu,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

export default function FoodDeliveryLanding() {
  const [selectedCity, setSelectedCity] = useState("New York City")
  const [hoveredFood, setHoveredFood] = useState<number | null>(null)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const floatingFoodItems = [
    { id: 1, icon: Pizza, name: "Pizza", color: "text-red-500", x: -280, y: -100, delay: 0, price: "$12.99" },
    { id: 2, icon: Coffee, name: "Coffee", color: "text-amber-600", x: -320, y: 50, delay: 0.3, price: "$4.50" },
    { id: 3, icon: Cake, name: "Cake", color: "text-pink-500", x: -280, y: 200, delay: 0.6, price: "$8.99" },
    { id: 4, icon: Sandwich, name: "Sandwich", color: "text-yellow-600", x: 280, y: -80, delay: 0.9, price: "$7.25" },
    { id: 5, icon: IceCream, name: "Ice Cream", color: "text-blue-400", x: 320, y: 80, delay: 1.2, price: "$5.75" },
    { id: 6, icon: Cookie, name: "Cookie", color: "text-orange-500", x: 280, y: 220, delay: 1.5, price: "$3.99" },
  ]

  const stats = [
    { icon: ChefHat, value: "500+", label: "Restaurants" },
    { icon: Clock, value: "15min", label: "Avg Delivery" },
    { icon: Truck, value: "24/7", label: "Service" },
  ]

  const navItems = ["Homepage", "Event", "News", "Contact", "Voucher"]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="w-full bg-white">
        {/* Enhanced Responsive Header */}
        <header className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4 lg:py-6 border-b border-gray-100 bg-white relative">
          <div className="flex items-center space-x-4 lg:space-x-8">
            <motion.div
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
                <ChefHat className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
              </div>
              <span className="font-bold text-gray-800 text-base lg:text-lg">FoodieHub</span>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-6">
              {navItems.map((item, index) => (
                <motion.a
                  key={item}
                  href="#"
                  className="text-gray-600 hover:text-orange-500 transition-colors relative"
                  whileHover={{ y: -2 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item}
                  <motion.div
                    className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500"
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </nav>
          </div>

          {/* Desktop Right Side */}
          <div className="hidden lg:flex items-center space-x-4">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Search className="w-5 h-5 text-gray-400 cursor-pointer" />
            </motion.div>
            <motion.div className="relative" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Bell className="w-5 h-5 text-gray-400 cursor-pointer" />
              <motion.div
                className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              />
            </motion.div>
            <div className="text-xs text-gray-500 hidden xl:block">
              <div className="font-medium">Tony Hawk</div>
              <div className="text-gray-400">ID: {currentTime.getSeconds()}</div>
            </div>
            <Button
              variant="outline"
              className="border-orange-500 text-orange-500 hover:bg-orange-50 hover:scale-105 transition-all duration-300"
            >
              Sign Up
            </Button>
          </div>

          {/* Mobile Right Side */}
          <div className="flex lg:hidden items-center space-x-3">
            <Search className="w-5 h-5 text-gray-400" />
            <div className="relative">
              <Bell className="w-5 h-5 text-gray-400" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
            </div>
            <Button variant="ghost" size="sm" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2">
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-lg lg:hidden z-50"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
              >
                <div className="px-4 py-4 space-y-4">
                  {navItems.map((item) => (
                    <a
                      key={item}
                      href="#"
                      className="block text-gray-600 hover:text-orange-500 transition-colors py-2"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item}
                    </a>
                  ))}
                  <div className="pt-4 border-t border-gray-100">
                    <Button variant="outline" className="w-full border-orange-500 text-orange-500 hover:bg-orange-50">
                      Sign Up
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* Enhanced Responsive Main Content */}
        <main className="relative flex flex-col lg:flex-row items-center justify-between px-4 sm:px-6 lg:px-8 py-8 lg:py-12 min-h-[600px] lg:min-h-[700px] overflow-hidden bg-white w-full">
          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 lg:w-2 lg:h-2 bg-orange-100 rounded-full opacity-40"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          {/* Left Content - Responsive */}
          <div className="flex-1 w-full lg:max-w-3xl z-10 lg:pr-8 text-center lg:text-left">
            <motion.div
              className="flex items-center justify-center lg:justify-start space-x-2 mb-4"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Sparkles className="w-4 h-4 lg:w-5 lg:h-5 text-yellow-500" />
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 text-xs lg:text-sm">
                New Experience
              </Badge>
            </motion.div>

            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight mb-4 lg:mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Hello. Are you wondering{" "}
              <motion.span
                className="bg-gradient-to-r from-yellow-200 to-orange-200 px-2 lg:px-3 py-1 lg:py-2 rounded-lg lg:rounded-xl inline-block"
                whileHover={{ scale: 1.05, rotate: 1 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                what to eat today?
              </motion.span>
              <br />
              <motion.span
                className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500"
                animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              >
                Call me now!!
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-gray-600 mb-6 lg:mb-8 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              LET'S GO TO INTERESTING PLACES TO EAT. WE ARE WAITING!
              <br />
              <span className="text-orange-500 font-medium">Discover amazing flavors near you.</span>
            </motion.p>

            {/* Responsive Stats */}
            <motion.div
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 lg:gap-8 mb-6 lg:mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="flex items-center space-x-2"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-orange-100 rounded-full flex items-center justify-center">
                    <stat.icon className="w-4 h-4 lg:w-5 lg:h-5 text-orange-500" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm lg:text-base">{stat.value}</div>
                    <div className="text-xs text-gray-500">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Responsive Action Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Select value={selectedCity} onValueChange={setSelectedCity}>
                <SelectTrigger className="w-full sm:w-56 h-12 lg:h-14 border-2 border-gray-200 hover:border-orange-300 transition-colors">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 lg:w-5 lg:h-5 text-orange-500" />
                    <SelectValue />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="New York City">New York City</SelectItem>
                  <SelectItem value="Los Angeles">Los Angeles</SelectItem>
                  <SelectItem value="Chicago">Chicago</SelectItem>
                  <SelectItem value="Miami">Miami</SelectItem>
                </SelectContent>
              </Select>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="w-full sm:w-auto h-12 lg:h-14 px-6 lg:px-10 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold shadow-lg">
                  <Zap className="w-4 h-4 lg:w-5 lg:h-5 mr-2" />
                  Discover Now
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Content - Responsive Character with food icons */}
          <div className="flex-1 relative flex justify-center items-center min-h-[400px] lg:min-h-[600px] mt-8 lg:mt-0 w-full">
            {/* Central Character */}
            <motion.div
              className="relative z-20"
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.6, type: "spring", stiffness: 100 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
            >
              <motion.img
  src="/hero.png"
  alt="Happy cartoon girl"
  className="w-80 sm:w-[28rem] lg:w-[36rem] h-auto object-contain drop-shadow-2xl bg-transparent"
  animate={{ y: [0, -10, 0] }}
  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
/>

              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-yellow-400/10 to-orange-400/10 rounded-full blur-3xl"
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
              />
            </motion.div>

            {/* Responsive Food Icons */}
            {floatingFoodItems.map((item) => {
              const IconComponent = item.icon
              // Responsive positioning
              const responsiveX = item.x * 0.5 // Reduce distance on smaller screens
              const responsiveY = item.y * 0.7

              return (
                <motion.div
                  key={item.id}
                  className="absolute cursor-pointer z-30 hidden sm:block"
                  style={{
                    left: `calc(50% + ${responsiveX}px)`,
                    top: `calc(50% + ${responsiveY}px)`,
                    transform: "translate(-50%, -50%)",
                  }}
                  initial={{ opacity: 0, scale: 0, rotate: -180 }}
                  animate={{
                    opacity: 1,
                    scale: hoveredFood === item.id ? 1.3 : 1,
                    rotate: 0,
                    y: [0, -15, 0],
                  }}
                  transition={{
                    duration: 0.8,
                    delay: item.delay,
                    y: {
                      duration: 2 + Math.random(),
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    },
                  }}
                  whileHover={{ scale: 1.4, rotate: 15, zIndex: 50 }}
                  onHoverStart={() => setHoveredFood(item.id)}
                  onHoverEnd={() => setHoveredFood(null)}
                >
                  <div className="relative">
                    <motion.div
                      className="w-12 h-12 lg:w-16 lg:h-16 bg-white rounded-xl lg:rounded-2xl shadow-lg flex items-center justify-center border-2 border-gray-100 hover:border-orange-300 transition-colors"
                      whileHover={{ boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                    >
                      <IconComponent className={`w-6 h-6 lg:w-8 lg:h-8 ${item.color}`} />
                    </motion.div>

                    <AnimatePresence>
                      {hoveredFood === item.id && (
                        <motion.div
                          className="absolute -top-10 lg:-top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-2 lg:px-3 py-1 rounded-lg text-xs lg:text-sm whitespace-nowrap z-50"
                          initial={{ opacity: 0, y: 10, scale: 0.8 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.8 }}
                          transition={{ duration: 0.2 }}
                        >
                          {item.name} - {item.price}
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )
            })}

            {/* Mobile Food Icons Grid */}
            <div className="absolute inset-0 sm:hidden flex items-center justify-center">
              <div className="grid grid-cols-3 gap-4 mt-8">
                {floatingFoodItems.slice(0, 6).map((item) => {
                  const IconComponent = item.icon
                  return (
                    <motion.div
                      key={item.id}
                      className="w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center border-2 border-gray-100"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: item.delay, duration: 0.5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <IconComponent className={`w-6 h-6 ${item.color}`} />
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Responsive Profile Cards */}
            <motion.div
              className="absolute bottom-4 lg:bottom-8 right-4 lg:right-8 bg-white rounded-xl lg:rounded-2xl shadow-xl p-3 lg:p-4 flex items-center space-x-2 lg:space-x-3 border border-gray-100 z-40"
              initial={{ opacity: 0, x: 50, y: 50 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
            >
              <div className="w-10 h-10 lg:w-14 lg:h-14 bg-gradient-to-r from-pink-100 to-orange-100 rounded-full flex items-center justify-center">
                <Cake className="w-5 h-5 lg:w-7 lg:h-7 text-pink-500" />
              </div>
              <div>
                <div className="font-semibold text-gray-900 text-sm lg:text-base">New Sweet Cake</div>
                <div className="flex items-center space-x-1">
                  <Star className="w-3 h-3 lg:w-4 lg:h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs lg:text-sm text-gray-600 font-medium">4.8</span>
                  <Heart className="w-3 h-3 lg:w-4 lg:h-4 text-red-400 ml-1 lg:ml-2" />
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute top-4 lg:top-8 left-4 lg:left-8 bg-white rounded-xl lg:rounded-2xl shadow-xl p-3 lg:p-4 flex items-center space-x-2 lg:space-x-3 border border-gray-100 z-40"
              initial={{ opacity: 0, x: -50, y: -50 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
            >
              <div className="w-10 h-10 lg:w-14 lg:h-14 bg-gradient-to-r from-red-100 to-orange-100 rounded-full flex items-center justify-center">
                <Pizza className="w-5 h-5 lg:w-7 lg:h-7 text-red-500" />
              </div>
              <div>
                <div className="font-semibold text-gray-900 text-sm lg:text-base">Mario's Pizza</div>
                <div className="flex items-center space-x-1">
                  <Star className="w-3 h-3 lg:w-4 lg:h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs lg:text-sm text-gray-600 font-medium">4.9</span>
                  <Clock className="w-3 h-3 lg:w-4 lg:h-4 text-green-500 ml-1 lg:ml-2" />
                  <span className="text-xs text-green-600">12 min</span>
                </div>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  )
}
