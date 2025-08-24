import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ChefHat, Home, Plus, BookOpen } from "lucide-react";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  
  const navigationItems = [
    { name: "Home", path: createPageUrl("Home"), icon: Home },
    { name: "AddRecipe", path: createPageUrl("AddRecipe"), icon: Plus, label: "Add Recipe" },
  ];

  const isActivePage = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
      <style>{`
        :root {
          --primary-orange: #f97316;
          --primary-amber: #f59e0b;
          --warm-brown: #92400e;
          --cream: #fef7ed;
          --soft-shadow: 0 4px 20px rgba(249, 115, 22, 0.1);
        }
      `}</style>
      
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-orange-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to={createPageUrl("Home")} className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <ChefHat className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">RecipeBook</span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-1">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 ${
                    isActivePage(item.path)
                      ? 'bg-orange-100 text-orange-700 shadow-sm'
                      : 'text-gray-600 hover:text-orange-600 hover:bg-orange-50'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span className="font-medium">{item.label || item.name}</span>
                </Link>
              ))}
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Link
                to={createPageUrl("AddRecipe")}
                className="flex items-center gap-2 bg-gradient-to-r from-orange-400 to-amber-400 text-white px-4 py-2 rounded-full hover:shadow-lg transition-all duration-200"
              >
                <Plus className="w-4 h-4" />
                <span className="font-medium">Add</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile navigation */}
      <div className="md:hidden bg-white border-b border-orange-100 px-4 py-2">
        <div className="flex justify-center gap-4">
          {navigationItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                isActivePage(item.path)
                  ? 'bg-orange-100 text-orange-700'
                  : 'text-gray-600 hover:text-orange-600 hover:bg-orange-50'
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span>{item.label || item.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}