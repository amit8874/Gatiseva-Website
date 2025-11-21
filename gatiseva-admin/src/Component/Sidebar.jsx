import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Home,
  ShoppingBag,
  Grid,
  Layers,
  Users,
  Image,
  ListOrdered,
  MapPin,
  Tag,
  Landmark,
  Star,
  Package2,
  ChevronRight,
  ChevronDown,
  ListOrderedIcon,
  Truck,
  Heart,
  ShoppingCart,
  PanelLeftClose,
  PanelRightOpen,
} from "lucide-react";
import GatiSevaLogo from "../assets/GatiSevaLogo.png";
import { motion, AnimatePresence } from "framer-motion";

const sidebarLinks = [
  { name: "Dashboard", icon: Home, path: "/" },
  { name: "Product", icon: ShoppingBag, path: "/product" },
  { name: "Store", icon: Grid, path: "/store" },
  {
    name: "Content",
    icon: Layers,
    subMenu: [
      { name: "Slider", icon: Image, path: "/content/slider" },
      { name: "Category", icon: ListOrdered, path: "/content/category" },
    ],
  },
  { name: "Users", icon: Users, path: "/users" },
  {
    name: "Order",
    icon: Package2,
    subMenu: [
      { name: "Orders", icon: ListOrderedIcon, path: "/order/orders" },
      { name: "Orders Tracking", icon: Truck, path: "/order/tracking" },
    ],
  },
  {
    name: "Wishlist & Cart",
    icon: Tag,
    subMenu: [
      { name: "Wishlist", icon: Heart, path: "/wishlist-cart/wishlist" },
      { name: "Cart", icon: ShoppingCart, path: "/wishlist-cart/cart" },
    ],
  },
  { name: "Offers & Promotion", icon: Landmark, path: "/offer-promotion" },
  { name: "Product Review", icon: Star, path: "/product-review" },
  { name: "Report", icon: MapPin, path: "/report" },
];

const Sidebar = ({ isMobileOpen, setIsMobileOpen }) => {
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(null);
  const [activeLink, setActiveLink] = useState("Dashboard");
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSubmenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const handleLinkClick = (link, subLink = null) => {
    // ✅ Always allow navigation even when collapsed
    if (subLink) {
      const newActive = `${link.name}/${subLink.name}`;
      setActiveLink(newActive);
      navigate(subLink.path);
    } else if (link.subMenu && !isCollapsed) {
      // Only toggle submenu if expanded
      toggleSubmenu(link.name);
    } else if (link.path) {
      setActiveLink(link.name);
      navigate(link.path);
    }
  };

  return (
    <div
      className={`fixed inset-y-0 left-0 transform ${
        isMobileOpen ? "translate-x-0" : "-translate-x-full"
      } lg:relative lg:translate-x-0 transition-all duration-500 ease-in-out z-30 ${
        isCollapsed ? "w-20" : "w-72"
      } bg-red-900 h-screen shadow-2xl flex flex-col`}
    >
      {/* Header */}
      <div
        className={`flex items-center justify-between p-4 ${
          isCollapsed ? "justify-center" : ""
        }`}
      >
        {!isCollapsed && (
          <img
            src={GatiSevaLogo}
            alt="GatiSeva Logo"
            className="h-12 w-48 transition-all duration-300"
          />
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-white bg-red-800 p-2 rounded-md hover:bg-red-700"
        >
          {isCollapsed ? (
            <PanelRightOpen className="w-5 h-5" />
          ) : (
            <PanelLeftClose className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-2 overflow-y-auto">
        {sidebarLinks.map((link) => (
          <div key={link.name}>
            {/* Main Menu */}
            <div
              onClick={() => handleLinkClick(link)}
              className={`flex items-center rounded-lg p-3 text-sm cursor-pointer transition-all duration-200 ${
                activeLink === link.name
                  ? "bg-red-700 text-white"
                  : "text-red-200 hover:bg-red-700 hover:text-white"
              }`}
            >
              <link.icon className="h-5 w-5 flex-shrink-0" />
              {!isCollapsed && (
                <span className="ml-3 flex-grow truncate">{link.name}</span>
              )}
              {!isCollapsed && link.subMenu && (
                <span className="ml-auto">
                  {openMenu === link.name ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </span>
              )}
            </div>

            {/* Submenu */}
            <AnimatePresence>
              {!isCollapsed && link.subMenu && openMenu === link.name && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="ml-8 mt-1 space-y-2"
                >
                  {link.subMenu.map((sub) => (
                    <div
                      key={sub.name}
                      onClick={() => handleLinkClick(link, sub)}
                      className={`flex items-center p-2 text-sm rounded-lg cursor-pointer transition-all duration-200 ${
                        activeLink === `${link.name}/${sub.name}`
                          ? "bg-red-800 text-white"
                          : "text-red-200 hover:bg-red-800 hover:text-white"
                      }`}
                    >
                      <sub.icon className="h-4 w-4 mr-2" />
                      <span>{sub.name}</span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div
        className={`p-3 bg-red-800 text-red-200 text-xs text-center transition-all duration-300 ${
          isCollapsed ? "text-[0px] opacity-0" : "opacity-100"
        }`}
      >
        <Star className="h-4 w-4 mx-auto mb-1 text-yellow-300" />
        Product Review
      </div>
    </div>
  );
};

export default Sidebar;
