"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  MdOutlineWbSunny,
  MdOutlineFileDownload,
  MdMenu,
  MdClose,
  MdLogin,
  MdLogout,
} from "react-icons/md";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const { status } = useSession();

  const isAuthenticated = status === "authenticated";
  const isLoading = status === "loading";

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" });
    setIsOpen(false);
  };

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Skills", href: "/skills" },
    { name: "Projects", href: "/projects" },
    { name: "Certifications", href: "/certifications" },
    { name: "Contact", href: "/contact" },
  ];

  const isActiveRoute = (item) =>
    item.href === "/"
      ? pathname === "/"
      : pathname === item.href ||
        pathname.startsWith(`${item.href}/`) ||
        (item.href === "/certifications" &&
          (pathname === "/certificate" ||
            pathname.startsWith("/certificate/")));

  return (
    <>
      {/* ================= DESKTOP NAVBAR ================= */}
      <nav className="hidden lg:flex h-20 bg-[#030912] shadow-lg shadow-purple-950 text-white items-center px-7 border-b border-gray-800 sticky top-0 z-50">
        {/* Logo */}
        <div>
          <Link
            href="/"
            className="text-[35px] flex gap-2 text-purple-500 font-extrabold items-center">
            AF
            <span className="text-sm text-white">Ansaf Fatima</span>
          </Link>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 flex justify-center">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = isActiveRoute(item);

              return (
                <li key={item.name} className="group relative">
                  <Link
                    href={item.href}
                    className={`relative py-6 transition-colors duration-300 font-medium ${
                      isActive
                        ? "text-purple-400 font-bold"
                        : "text-slate-300 hover:text-purple-400"
                    }`}>
                    {item.name}

                    <span
                      className={`absolute left-1/2 -bottom-1 h-[2.5px] -translate-x-1/2 bg-purple-500 rounded-full transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-5">
          {/* Github */}
          <a
            href="https://github.com/fatimaann07"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl hover:scale-110 transition-all text-slate-300 hover:text-white"
            aria-label="GitHub">
            <FaGithub />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/fatimaann07/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl hover:scale-110 transition-all text-slate-300 hover:text-white"
            aria-label="LinkedIn">
            <FaLinkedin />
          </a>

          {/* Resume */}
          <a
            href="/Resume.pdf"
            download="Ansaf_Fatima_Resume.pdf"
            className="h-10 flex items-center justify-center px-4 border border-purple-700 rounded-lg text-sm bg-purple-700 font-semibold gap-2 hover:bg-purple-600 transition-colors shadow-lg shadow-purple-950/40">
            Download Resume
            <MdOutlineFileDownload size={20} />
          </a>

          {/* Login / Logout */}
          {!isLoading &&
            (isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="h-10 flex items-center justify-center px-4 border border-red-500/40 rounded-lg text-sm bg-red-500/10 text-red-400 font-semibold gap-2 hover:bg-red-500 hover:text-white transition-colors">
                Logout
                <MdLogout size={20} />
              </button>
            ) : (
              <Link
                href="/login"
                className="h-10 flex items-center justify-center px-4 border border-purple-500/40 rounded-lg text-sm bg-purple-600/20 text-purple-300 font-semibold gap-2 hover:bg-purple-600 hover:text-white transition-colors">
                Login
                <MdLogin size={20} />
              </Link>
            ))}
        </div>
      </nav>

      {/* ================= MOBILE NAVBAR ================= */}
      <nav className="lg:hidden h-17 bg-[#030912] text-white border-b border-gray-800 flex items-center justify-between px-5 shadow-lg shadow-purple-950 sticky top-0 z-50">
        {/* Logo */}
        <Link
          href="/"
          className="text-[30px] flex gap-2 text-purple-500 font-extrabold items-center">
          AF
          <span className="text-sm text-white">Ansaf Fatima</span>
        </Link>

        {/* Hamburger */}
        <button
          onClick={() => setIsOpen(true)}
          className="text-3xl text-white hover:text-purple-500 transition-colors"
          aria-label="Open menu">
          <MdMenu />
        </button>
      </nav>

      {/* Background Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
        />
      )}

      {/* ================= SIDE DRAWER ================= */}
      <aside
        className={`lg:hidden fixed top-0 right-0 h-full w-72 bg-[#080d17] border-l border-gray-800 z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}>
        {/* Drawer Header */}
        <div className="h-18 flex items-center justify-between px-6 border-b border-gray-800">
          <div className="text-purple-500 text-2xl font-extrabold">AF</div>

          <button
            onClick={() => setIsOpen(false)}
            className="text-3xl hover:text-purple-500 transition-colors text-slate-300"
            aria-label="Close menu">
            <MdClose />
          </button>
        </div>

        {/* Navigation */}
        <ul className="flex flex-col px-6 py-6 gap-2">
          {navItems.map((item) => {
            const isActive = isActiveRoute(item);

            return (
              <li key={item.name} className="group relative">
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block py-3 relative transition-colors duration-300 text-sm font-medium ${
                    isActive
                      ? "text-purple-400 font-bold"
                      : "text-slate-300 hover:text-purple-400"
                  }`}>
                  {item.name}

                  <span
                    className={`absolute left-0 -bottom-0.5 h-0.5 bg-purple-500 rounded-full transition-all duration-300 ${
                      isActive ? "w-1/3" : "w-0 group-hover:w-1/3"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Divider */}
        <div className="mx-6 border-t border-gray-800" />

        {/* Social Icons */}
        <div className="px-6 py-6">
          <p className="text-gray-400 text-sm mb-4">Connect with me</p>

          <div className="flex gap-5">
            <a
              href="https://github.com/fatimaann07"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl hover:text-purple-500 hover:scale-110 transition-all text-slate-300"
              aria-label="GitHub">
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/fatimaann07/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl hover:text-purple-500 hover:scale-110 transition-all text-slate-300"
              aria-label="LinkedIn">
              <FaLinkedin />
            </a>

            <button
              type="button"
              className="text-2xl hover:text-purple-500 hover:scale-110 transition-all text-slate-300"
              aria-label="Theme">
              <MdOutlineWbSunny />
            </button>
          </div>
        </div>

        {/* Resume */}
        <div className="px-6 mb-4">
          <a
            href="/Resume.pdf"
            download="Ansaf_Fatima_Resume.pdf"
            className="w-full h-11 flex items-center justify-center px-4 border border-purple-700 rounded-lg text-sm bg-purple-700 font-semibold gap-2 hover:bg-purple-600 transition-colors shadow-lg shadow-purple-950/40 text-white">
            Download Resume
            <MdOutlineFileDownload size={20} />
          </a>
        </div>

        {/* Mobile Login / Logout */}
        <div className="px-6">
          {!isLoading &&
            (isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="w-full h-11 flex items-center justify-center px-4 border border-red-500/40 rounded-lg text-sm bg-red-500/10 text-red-400 font-semibold gap-2 hover:bg-red-500 hover:text-white transition-colors">
                Logout
                <MdLogout size={20} />
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="w-full h-11 flex items-center justify-center px-4 border border-purple-500/40 rounded-lg text-sm bg-purple-600/20 text-purple-300 font-semibold gap-2 hover:bg-purple-600 hover:text-white transition-colors">
                Login
                <MdLogin size={20} />
              </Link>
            ))}
        </div>
      </aside>
    </>
  );
}

export default Navbar;
