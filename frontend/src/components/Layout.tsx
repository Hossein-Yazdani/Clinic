import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

function Layout() {
    return (
        <div className="min-h-screen flex flex-col overflow-x-hidden" dir="rtl">
            <Navbar />

            <main className="flex-grow w-full">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}

export default Layout;
