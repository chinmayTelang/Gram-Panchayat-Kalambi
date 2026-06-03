import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Menu, X, Phone } from "lucide-react";

const navItems = [
  { path: "/", mr: "मुखपृष्ठ", en: "Home" },
  { path: "/about", mr: "आमच्याबद्दल", en: "About" },
  { path: "/committee", mr: "पंचायत समिती", en: "Committee" },
  { path: "/staff", mr: "कर्मचारी", en: "Staff" },
  { path: "/emergency", mr: "आपत्कालीन", en: "Emergency" },
  { path: "/schemes", mr: "योजना", en: "Schemes" },
  { path: "/announcements", mr: "सूचना", en: "Notices" },
  { path: "/grievance", mr: "तक्रार", en: "Grievance" },
  { path: "/gallery", mr: "गॅलरी", en: "Gallery" },
  { path: "/contact", mr: "संपर्क", en: "Contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, toggleLanguage, t } = useLanguage();
  const location = useLocation();

  return (
    <>
      {/* Top SOS Bar */}
      <div className="bg-red-600 text-white text-sm py-1.5 px-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="font-semibold flex items-center gap-1">
              <Phone className="w-3 h-3" /> SOS:
            </span>

            <a href="tel:100" className="hover:underline">
              {t("पोलीस", "Police")}: 100
            </a>

            <a href="tel:101" className="hover:underline hidden sm:inline">
              {t("अग्निशमन", "Fire")}: 101
            </a>

            <a href="tel:108" className="hover:underline">
              {t("रुग्णवाहिका", "Ambulance")}: 108
            </a>
          </div>

          <button
            onClick={toggleLanguage}
            className="font-semibold bg-white/20 hover:bg-white/30 px-3 py-0.5 rounded text-xs"
          >
            {lang === "mr" ? "English" : "मराठी"}
          </button>
        </div>
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-blue-900 text-white shadow-lg">
        <div className="container mx-auto flex items-center justify-between py-3 px-2">

          {/* Left Section */}
          <div className="flex items-center gap-3">

            {/* LEFT LOGO */}
            <img
              src="/img/logo1.png"
              alt="Left Logo"
              className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full"
            />

            {/* TITLE */}
            <Link to="/" className="text-left">
              <h1 className="text-xs sm:text-sm lg:text-base font-bold leading-tight">
                {t("ग्रामपंचायत कळंबी", "Gram Panchayat Kalambi")}
              </h1>

              <p className="text-[9px] sm:text-[10px] opacity-80">
                {t("ता. कळमेश्वर, जि. नागपूर", "Tal. Kalmeshwar, Dist. Nagpur")}
              </p>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">

            {navItems.slice(0, 8).map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded text-xs font-medium transition ${
                  location.pathname === item.path
                    ? "bg-white/20"
                    : "hover:bg-white/10"
                }`}
              >
                {t(item.mr, item.en)}
              </Link>
            ))}

            {/* More Dropdown */}
            <div className="relative group">
              <button className="px-3 py-2 rounded text-xs hover:bg-white/10">
                {t("अधिक", "More")} ▾
              </button>

              <div className="absolute right-0 top-full hidden group-hover:block">
                <div className="bg-white text-black rounded shadow-lg py-1 min-w-[160px]">
                  {navItems.slice(8).map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="block px-4 py-2 text-sm hover:bg-gray-100"
                    >
                      {t(item.mr, item.en)}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">

            {/* RIGHT LOGO */}
            <img
              src="/img/logo2.jpeg"
              alt="Right Logo"
              className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full"
            />

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden border-t border-white/20 pb-4">
            <div className="container mx-auto grid grid-cols-2 gap-1 pt-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`px-3 py-2 rounded text-sm ${
                    location.pathname === item.path
                      ? "bg-white/20"
                      : "hover:bg-white/10"
                  }`}
                >
                  {t(item.mr, item.en)}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;