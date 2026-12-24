import { useEffect, useState } from "react";
import { Calculator, Menu, X } from "lucide-react";
import ScientificCalculator from "./calculator/ScientificCalculator";

const NAV_ITEMS = ["Services", "Schedule", "Testimonials", "Contact"] as const;

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <nav className="bg-gradient-to-r from-indigo-50 to-indigo-100 shadow-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <a
            href="#"
            className="flex items-center space-x-3 md:space-x-4 group"
          >
            <Calculator className="w-8 h-8 md:w-10 md:h-10 text-indigo-600 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-105" />
            <span className="text-xl md:text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 text-transparent bg-clip-text">
              School of Mathematics
            </span>
          </a>

          <div className="hidden md:flex items-center space-x-10">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-800 hover:text-indigo-600 transition-colors duration-200 font-medium hover:underline"
              >
                {item}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setIsCalculatorOpen(true)}
              className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center gap-3 shadow-lg font-medium"
            >
              <Calculator className="w-5 h-5" />
              Calculator
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl hover:bg-indigo-200 transition-colors duration-200 active:scale-95"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-indigo-600" />
            ) : (
              <Menu className="w-6 h-6 text-indigo-600" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm md:hidden animate-backdrop-in"
          onClick={() => setIsMenuOpen(false)}
        >
          <div
            id="mobile-menu"
            className="absolute right-0 top-20 w-full max-w-sm h-[calc(100vh-5rem)] bg-white/95 backdrop-blur-lg border-l border-indigo-100 shadow-2xl animate-drawer-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-6 space-y-4 overflow-y-auto h-full">
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-indigo-600 px-4">
                  MENU
                </h3>
                <div className="bg-indigo-50/50 rounded-2xl p-2 space-y-1">
                  {NAV_ITEMS.map((item) => (
                    <a
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      onClick={() => setIsMenuOpen(false)}
                      className="block py-3 px-4 text-gray-800 hover:text-indigo-600 hover:bg-white rounded-xl font-medium transition-all duration-200"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </div>

              <div className="px-4 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setIsCalculatorOpen(true);
                    setIsMenuOpen(false);
                  }}
                  className="w-full bg-indigo-600 text-white py-4 px-5 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-3 hover:bg-indigo-700 active:scale-95 shadow-md"
                >
                  <Calculator className="w-5 h-5" />
                  Open Calculator
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Calculator Modal */}
      <ScientificCalculator
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
      />
    </nav>
  );
}
