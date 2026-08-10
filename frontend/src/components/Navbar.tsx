import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Activity, Menu, X, Home, Users, Newspaper, CalendarCheck, DollarSign, Info } from 'lucide-react';

const mobileLinks = [
    { to: '/', label: 'خانه', icon: Home },
    { to: '/doctors', label: 'متخصصان', icon: Users },
    { to: '/articles', label: 'مقالات', icon: Newspaper },
    { to: '/prices', label: 'تعرفه ها', icon: DollarSign },
    { to: '/prices', label: ' درباره ما', icon: Info },


];
function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [mobileOpen]);

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setMobileOpen(false);
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, []);

    const closeMenu = () => setMobileOpen(false);

    const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
        `transition ${isActive ? 'text-blue-600 font-semibold' : 'hover:text-blue-600'}`;

    const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
        `flex items-center gap-3 w-full text-right py-3 px-4 rounded-xl font-medium transition ${
            isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600'
        }`;

    return (
        <>
            <header className="bg-white/90 backdrop-blur-sm shadow-sm sticky top-0 z-50 border-b border-gray-100">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-blue-600 shrink-0">
                        <Activity size={28} className="text-blue-600" />
                        <span>کلینیک ارتوپدی فنی</span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-gray-600 font-medium">
                        <NavLink to="/" end className={desktopLinkClass}>خانه</NavLink>
                        <NavLink to="/doctors" className={desktopLinkClass}>متخصصین</NavLink>
                        <NavLink to="/articles" className={desktopLinkClass}>مقالات</NavLink>
                        <NavLink to="/articles" className={desktopLinkClass}>مقالات</NavLink>
                        <NavLink to="/articles" className={desktopLinkClass}>تعرفه ها</NavLink>
                        <NavLink to="/articles" className={desktopLinkClass}>درباره ما</NavLink>

                        <Link to="/appointment" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition shadow-sm hover:shadow-md">
                            رزرو نوبت
                        </Link>
                    </nav>

                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition text-gray-600"
                        aria-label="منو"
                        aria-expanded={mobileOpen}
                    >
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </header>

            {/* بکدراپ */}
            <div
                className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
                    mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
                onClick={closeMenu}
                aria-hidden="true"
            />

            {/* منوی کشویی موبایل */}
            <aside
                className={`fixed top-0 left-0 z-50 h-full w-72 max-w-[85vw] bg-white shadow-2xl transition-transform duration-300 ease-in-out md:hidden flex flex-col ${
                    mobileOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
                dir="rtl"
                aria-label="منوی موبایل"
            >
                <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100 shrink-0">
                    <Link to="/" onClick={closeMenu} className="flex items-center gap-2 font-bold text-blue-600">
                        <Activity size={24} />
                        <span className="text-lg">کلینیک ارتوپدی فنی</span>
                    </Link>
                    <button
                        onClick={closeMenu}
                        className="p-2 rounded-lg hover:bg-gray-100 transition text-gray-500"
                        aria-label="بستن منو"
                    >
                        <X size={22} />
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-1">
                    {mobileLinks.map(({ to, label, icon: Icon }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={to === '/'}
                            onClick={closeMenu}
                            className={mobileLinkClass}
                        >
                            <Icon size={20} className="shrink-0" />
                            <span>{label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="p-3 border-t border-gray-100 shrink-0">
                    <Link
                        to="/appointment"
                        onClick={closeMenu}
                        className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white py-3 px-4 rounded-xl font-bold hover:bg-blue-700 transition shadow-md shadow-blue-200"
                    >
                        <CalendarCheck size={20} />
                        رزرو نوبت آنلاین
                    </Link>
                </div>
            </aside>
        </>
    );
}

export default Navbar;
