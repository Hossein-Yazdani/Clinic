import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import type { Service } from '../types';
import { ArrowLeft, ShieldCheck, Stethoscope, Clock, Activity } from 'lucide-react';

const fetchServices = async (): Promise<Service[]> => {
    const response = await api.get('/services');
    return response.data;
};

function Home() {
    const { data: services, isLoading } = useQuery({
        queryKey: ['services'],
        queryFn: fetchServices,
    });

    if (isLoading)
        return <div className="text-center mt-20 text-xl text-gray-500">در حال بارگذاری...</div>;

    return (
        <div className="w-full">
            {/* Hero */}
            <section className="bg-gradient-to-l from-blue-50 to-white py-12 sm:py-16 md:py-20 border-b border-gray-100">
                <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8 md:gap-12">
                    <div className="w-full text-center md:text-right">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4 sm:mb-6">
                            سلامتی شما، <br className="hidden sm:block" /> تخصص ماست.
                        </h1>
                        <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                            کلینیک ارتوپدی فنی با بهره‌گیری از جدیدترین تکنولوژی‌های روز دنیا و کادر
                            پزشکی متخصص، خدمات ارتوپدی را در بالاترین سطح کیفیت به شما عزیزان ارائه
                            می‌دهد.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
                            <Link
                                to="/appointment"
                                className="w-full sm:w-auto text-center bg-blue-600 text-white px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
                            >
                                رزرو نوبت آنلاین
                            </Link>
                            <Link
                                to="/doctors"
                                className="w-full sm:w-auto text-center border border-gray-300 text-gray-700 px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
                            >
                                   متخصصان ما
                            </Link>
                        </div>
                    </div>

                    <div className="w-full hidden md:flex justify-center">
                        <div className="bg-blue-100 rounded-2xl h-72 lg:h-80 w-full max-w-sm flex items-center justify-center text-blue-300">
                            <Stethoscope size={120} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="max-w-6xl mx-auto px-4 py-10 sm:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 text-center">
                <div className="w-full p-6">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <ShieldCheck />
                    </div>
                    <h3 className="font-bold text-lg text-gray-800">تضمین کیفیت</h3>
                    <p className="text-gray-500 text-sm mt-2">استفاده از بهترین و باکیفیت‌ترین متریال‌های ارتوپدی</p>
                </div>
                <div className="w-full p-6">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Stethoscope />
                    </div>
                    <h3 className="font-bold text-lg text-gray-800">متخصصین با تجربه</h3>
                    <p className="text-gray-500 text-sm mt-2">تیم مجرب و باتجربه در زمینه جراحی و فنی ارتوپدی</p>
                </div>
                <div className="w-full p-6">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Clock />
                    </div>
                    <h3 className="font-bold text-lg text-gray-800">پاسخگویی سریع</h3>
                    <p className="text-gray-500 text-sm mt-2">سیستم نوبت‌دهی آنلاین برای صرفه‌جویی در زمان شما</p>
                </div>
            </section>

            {/* Services */}
            <section className="max-w-6xl mx-auto px-4 py-10 sm:py-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-8 sm:mb-12">
                    خدمات تخصصی ما
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {services?.map((service) => (
                        <Link
                            to={`/services/${service.slug}`}
                            key={service.id}
                            className="w-full bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-50 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 block group"
                        >
                            <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 text-blue-600">
                                <Activity size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition">
                                {service.title}
                            </h3>
                            <p className="text-gray-500 leading-relaxed mb-4">{service.description}</p>
                            <span className="flex items-center gap-2 text-blue-600 font-semibold text-sm">
                                ادامه مطلب <ArrowLeft size={16} />
                            </span>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default Home;
