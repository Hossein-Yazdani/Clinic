import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Menu, X } from 'lucide-react';

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { title: 'خانه', to: '/' },
        { title: 'متخصصین', to: '/doctors' },
        { title: 'مقالات', to: '/articles' },
        { title: 'درباره ما', to: '/about' },
        { title: 'تعرفه ها', to: '/prices' },
    ];

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 shadow-sm backdrop-blur-sm">

            <div className="mx-auto max-w-6xl px-4">

                <div className="relative flex h-16 items-center md:h-auto md:flex-col lg:h-20 lg:flex-row">

                    {/* Hamburger - فقط موبایل */}
                    <button
                        type="button"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-700 transition hover:bg-gray-100 md:hidden"
                        aria-label={isMenuOpen ? 'بستن منو' : 'باز کردن منو'}
                    >
                        {isMenuOpen ? (
                            <X size={25} />
                        ) : (
                            <Menu size={25} />
                        )}
                    </button>

                    {/* Logo */}
                    <Link
                        to="/"
                        onClick={closeMenu}
                        className="
                            flex items-center gap-2
                            font-bold text-blue-600
                            text-lg sm:text-xl md:text-2xl
                            absolute left-1/2 -translate-x-1/2
                            md:static md:translate-x-0
                            lg:shrink-0
                        "
                    >
                        <Activity
                            size={28}
                            className="shrink-0"
                        />

                        <span className=" py-6 whitespace-nowrap">
                            کلینیک ارتوپد فنی اطلس
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav
                        className="
                            hidden
                            md:flex
                            items-center
                            gap-5
                            py-3
                            text-sm
                            font-medium
                            text-gray-600
                            lg:mr-auto
                            lg:py-0
                            lg:text-base
                            xl:gap-8
                        "
                    >
                        {navLinks.map((item) => (
                            <Link
                                key={item.to}
                                to={item.to}
                                className="whitespace-nowrap transition hover:text-blue-600"
                            >
                                {item.title}
                            </Link>
                        ))}

                        <Link
                            to="/appointment"
                            className="whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md lg:px-5"
                        >
                            رزرو نوبت
                        </Link>
                    </nav>

                    {/* فضای خالی موبایل برای متعادل شدن Header */}
                    <div className="h-10 w-10 md:hidden" />

                </div>

                {/* ================= MOBILE MENU ================= */}
                <div
                    className={`
                        overflow-hidden
                        transition-all
                        duration-300
                        md:hidden
                        ${isMenuOpen
                        ? 'max-h-[500px] border-t border-gray-100 opacity-100'
                        : 'max-h-0 opacity-0'
                    }
                    `}
                >
                    <nav className="flex flex-col gap-1 py-4 text-gray-600">

                        {navLinks.map((item) => (
                            <Link
                                key={item.to}
                                to={item.to}
                                onClick={closeMenu}
                                className="rounded-lg px-4 py-3 transition hover:bg-gray-50 hover:text-blue-600"
                            >
                                {item.title}
                            </Link>
                        ))}

                        <Link
                            to="/appointment"
                            onClick={closeMenu}
                            className="mt-2 rounded-lg bg-blue-600 px-5 py-3 text-center text-white transition hover:bg-blue-700"
                        >
                            رزرو نوبت
                        </Link>

                    </nav>
                </div>

            </div>
        </header>
    );
}

export default Navbar;