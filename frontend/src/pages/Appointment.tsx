// src/pages/Appointment.tsx
import { useState, useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import api from '../api/axios';
import { User, Phone, MessageSquare, CalendarCheck, ShieldCheck, Clock, RefreshCw } from 'lucide-react';

function AppointmentPage() {
    // استیت‌های فرم
    const [fullName, setFullName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [message, setMessage] = useState('');
    const [otpCode, setOtpCode] = useState('');

    // استیت مدیریت مراحل (1: فرم اولیه، 2: وارد کردن کد، 3: موفقیت)
    const [step, setStep] = useState(1);

    // استیت‌های تایمر (Countdown)
    const [timer, setTimer] = useState(0); // ثانیه‌های باقیمانده
    const [canResend, setCanResend] = useState(false); // آیا دکمه ارسال مجدد فعال است؟

    // هوک مدیریت تایمر
    useEffect(() => {
        // فقط در مرحله 2 و وقتی تایمر بزرگتر از 0 است اجرا شود
        if (step === 2 && timer > 0) {
            const interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);

            // پاک کردن interval وقتی تایmer صفر میشه یا کامپوننت unmount میشه
            return () => clearInterval(interval);
        } else if (timer === 0 && step === 2) {
            setCanResend(true); // وقتی تایمر صفر شد، دکمه ارسال مجدد فعال شود
        }
    }, [step, timer]);

    // تابع فرمت کردن زمان (مثلا 120 ثانیه رو میکنه 02:00)
    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    // Mutation برای ارسال کد (مرحله 1 و ارسال مجدد)
    const sendOtpMutation = useMutation({
        mutationFn: async () => {
            await api.post('/otp/send', { phone_number: phoneNumber });
        },
        onSuccess: () => {
            setStep(2); // رفتن به مرحله وارد کردن کد
            setTimer(120); // شروع تایمر 2 دقیقه‌ای (120 ثانیه)
            setCanResend(false); // دکمه ارسال مجدد غیرفعال شود
        },
        onError: (error: any) => {
            alert(error.response?.data?.message || 'خطا در ارسال کد. دوباره تلاش کنید.');
        }
    });

    // Mutation برای تایید کد و ثبت نوبت (مرحله 2)
    const verifyAndBookMutation = useMutation({
        mutationFn: async () => {
            const response = await api.post('/otp/verify', {
                phone_number: phoneNumber,
                code: otpCode,
                full_name: fullName,
                message: message,
            });
            return response.data;
        },
        onSuccess: () => {
            setStep(3); // رفتن به مرحله موفقیت
        },
        onError: (error: any) => {
            alert(error.response?.data?.message || 'کد اشتباه است یا منقضی شده.');
        }
    });

    const handleSendOtp = (e: React.FormEvent) => {
        e.preventDefault();
        sendOtpMutation.mutate();
    };

    const handleVerify = (e: React.FormEvent) => {
        e.preventDefault();
        verifyAndBookMutation.mutate();
    };

    return (
        <div className="max-w-2xl mx-auto px-4 py-16">
            <div className="text-center mb-10">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-blue-600">
                    <CalendarCheck size={32} />
                </div>
                <h1 className="text-3xl font-extrabold text-gray-900">رزرو نوبت آنلاین</h1>
                <p className="text-gray-500 mt-2">برای تایید نوبت، شماره موبایل خود را تایید کنید.</p>
            </div>

            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gray-50">

                {/* === مرحله 1: فرم اطلاعات و شماره موبایل === */}
                {step === 1 && (
                    <form onSubmit={handleSendOtp} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">نام و نام خانوادگی</label>
                            <div className="relative">
                                <User className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required
                                    placeholder="مثلا: علی رضایی"
                                    className="w-full pr-10 pl-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">شماره تماس</label>
                            <div className="relative">
                                <Phone className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="tel"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                    required
                                    placeholder="09123456789"
                                    className="w-full pr-10 pl-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">توضیحات (اختیاری)</label>
                            <div className="relative">
                                <MessageSquare className="absolute right-3 top-4 text-gray-400" size={20} />
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="مشکل یا خدمت مورد نیاز خود را شرح دهید..."
                                    className="w-full pr-10 pl-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition min-h-[100px]"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={sendOtpMutation.isPending}
                            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200 disabled:opacity-50 disabled:shadow-none flex items-center justify-center gap-2"
                        >
                            {sendOtpMutation.isPending ? 'در حال ارسال کد...' : 'ارسال کد تایید'}
                        </button>
                    </form>
                )}

                {/* === مرحله 2: وارد کردن کد تایید === */}
                {step === 2 && (
                    <form onSubmit={handleVerify} className="space-y-6 text-center">
                        <div className="p-4 bg-blue-50 rounded-xl text-blue-800 text-sm flex items-center justify-center gap-2">
                            <ShieldCheck size={20} />
                            <span>کد تایید ۴ رقمی به شماره {phoneNumber} ارسال شد.</span>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">کد تایید</label>
                            <input
                                type="text"
                                inputMode="numeric"
                                maxLength={4}
                                value={otpCode}
                                onChange={(e) => setOtpCode(e.target.value.replace(/[^0-9]/g, ''))}
                                required
                                placeholder="----"
                                className="w-full text-center text-3xl tracking-[0.5em] font-bold py-4 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={verifyAndBookMutation.isPending}
                            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200 disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            {verifyAndBookMutation.isPending ? 'در حال ثبت...' : 'تایید و ثبت نوبت نهایی'}
                        </button>

                        {/* === بخش تایمر و ارسال مجدد (UX جذاب) === */}
                        <div className="pt-4 border-t border-gray-100 mt-4">
                            {canResend ? (
                                // وقتی تایمر تمام شد، دکمه‌ها ظاهر شوند
                                <div className="flex flex-col items-center gap-4">
                                    <button
                                        type="button"
                                        onClick={() => sendOtpMutation.mutate()}
                                        disabled={sendOtpMutation.isPending}
                                        className="text-blue-600 font-semibold hover:text-blue-700 flex items-center justify-center gap-2 disabled:opacity-50"
                                    >
                                        <RefreshCw size={16} className={sendOtpMutation.isPending ? 'animate-spin' : ''} />
                                        {sendOtpMutation.isPending ? 'در حال ارسال...' : 'ارسال مجدد کد'}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        className="text-sm text-gray-400 hover:text-gray-600 transition"
                                    >
                                        &larr; تغییر شماره موبایل یا اطلاعات
                                    </button>
                                </div>
                            ) : (
                                // وقتی تایمر در حال کار است، فقط زمان نشان داده شود
                                <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
                                    <Clock size={16} />
                                    <span>امکان ارسال مجدد یا تغییر شماره تا:</span>
                                    <span className="font-mono font-bold text-gray-700 tabular-nums">{formatTime(timer)}</span>
                                </p>
                            )}
                        </div>
                    </form>
                )}

                {/* === مرحله 3: نمایش پیام موفقیت === */}
                {step === 3 && (
                    <div className="text-center py-10">
                        <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
                            <ShieldCheck size={48} />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-3">نوبت شما با موفقیت ثبت شد!</h2>
                        <p className="text-gray-500">کارشناسان ما در اسرع وقت با شما تماس خواهند گرفت.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AppointmentPage;