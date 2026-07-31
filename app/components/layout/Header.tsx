import { useState, useCallback } from "react";
import { Link, NavLink } from "react-router";
import { Menu, X, Search, User, ShoppingBag } from "lucide-react";

import Container from "~/components/layout/Container";
import { useCartContext } from "~/context/CartContext";

const navigation = [
  { name: "Home", path: "/", disabled: false },
  { name: "Shop", path: "/shop", disabled: true },
  { name: "About", path: "/about", disabled: true },
  { name: "Contact", path: "/contact", disabled: true },
  { name: "Blog", path: "/blog", disabled: true },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  const { totalItems } = useCartContext();

  return (
    <header className="border-b border-gray-200">
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link
            to="/"
            className="font-['Bebas_Neue'] text-[32px] tracking-[0.06em] text-[#1F3044]"
          >
            THE ONLINE STORE
          </Link>

          <nav className="hidden items-center gap-10 lg:flex">
            {navigation.map(({ name, path, disabled }) =>
              disabled ? (
                <span key={path} className="cursor-not-allowed text-gray-400">
                  {name}
                </span>
              ) : (
                <NavLink
                  key={path}
                  to={path}
                  className={({ isActive }) =>
                    `transition-colors ${
                      isActive
                        ? "font-medium text-[#1F3044]"
                        : "text-gray-500 hover:text-[#1F3044]"
                    }`
                  }
                >
                  {name}
                </NavLink>
              ),
            )}
          </nav>

          <div className="flex items-center gap-5 text-[#1F3044]">
            <button
              type="button"
              aria-label="Search"
              className="cursor-pointer"
            >
              <Search size={22} />
            </button>

            <button
              type="button"
              aria-label="Account"
              className="cursor-pointer"
            >
              <User size={22} />
            </button>

            <Link
              to="/cart"
              aria-label="Shopping cart"
              className="relative cursor-pointer"
            >
              <ShoppingBag size={22} />
              {totalItems > 0 && (
                <span
                  className="absolute -right-2 -top-2 
                  flex h-5 w-5 items-center justify-center
                  rounded-full
                  bg-[#1F3044]
                  text-xs
                  text-white"
                >
                  {totalItems}
                </span>
              )}
            </Link>

            <button
              type="button"
              aria-label="Toggle menu"
              className="cursor-pointer lg:hidden"
              onClick={toggleMobileMenu}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <ul className="flex flex-col gap-4">
            {navigation.map(({ name, path, disabled }) => (
              <li key={path}>
                {disabled ? (
                  <span className="cursor-not-allowed text-gray-400">
                    {name}
                  </span>
                ) : (
                  <NavLink
                    to={path}
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      isActive ? "font-medium text-[#1F3044]" : "text-gray-500"
                    }
                  >
                    {name}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        )}
      </Container>
    </header>
  );
}
