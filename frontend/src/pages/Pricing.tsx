// src/pages/Pricing.tsx
import { Download } from 'lucide-react';

function Pricing() {
    return (
        <div className="max-w-5xl mx-auto px-4 py-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-extrabold text-gray-900">تعرفه خدمات کلینیک</h1>
                <p className="text-gray-500 mt-2">لیست قیمت‌ها و خدمات ارائه شده در کلینیک ارتوپدی فنی</p>
            </div>

            <div className="bg-white p-2 rounded-2xl shadow-xl border border-gray-100 overflow-hidden">

                <iframe
                    src="/orthosis-prosthesis.pdf#toolbar=1"
                    title="تعرفه خدمات کلینیک"
                    className="w-full h-[800px] rounded-xl"
                    style={{ border: 'none' }}
                ></iframe>
            </div>

            <div className="text-center mt-6">
                <a
                    href="/orthosis-prosthesis.pdf"
                    download
                    className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 font-semibold px-6 py-3 rounded-lg hover:bg-blue-100 transition"
                >
                    <Download size={20} />
                    دانلود فایل تعرفه‌ها (PDF)
                </a>
            </div>
        </div>
    );
}

export default Pricing;