<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Otp;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Validator;
use App\Notifications\SendOtpNotification;
use App\Models\Appointment;
class OtpController extends Controller
{
    public function send(Request $request)
    {
        // ۱. اعتبارسنجی شماره موبایل
        $validator = Validator::make($request->all(), [
            'phone_number' => ['required', 'string', 'regex:/^09[0-9]{9}$/']
        ]);

        if ($validator->fails()) {
            return response()->json(['message' => 'شماره موبایل نامعتبر است.'], 422);
        }

        $phoneNumber = $request->phone_number;

        // ۲. جلوگیری از اسپم (Rate Limiting)
        $lastOtp = Otp::where('phone_number', $phoneNumber)
            ->where('created_at', '>=', now()->subMinutes(2))
            ->first();

        if ($lastOtp) {
            return response()->json(['message' => 'برای دریافت کد جدید، ۲ دقیقه صبر کنید.'], 429);
        }

        // ۳. ساخت کد ۴ رقمی رندم
        $code = rand(1000, 9999);

        // ۴. ذخیره کد در دیتابیس
        Otp::create([
            'phone_number' => $phoneNumber,
            'code' => $code,
            'is_used' => false,
            'expires_at' => now()->addMinutes(2),
        ]);

        // ۵. ارسال پیامک با سیستم Notification لاراول
        // چون کاربر هنوز در سایت ثبت نکرده‌ایم، از Notification::route استفاده می‌کنیم
        try {
            Notification::route('mobile', $phoneNumber)
                ->notify(new SendOtpNotification($code));
        } catch (\Exception $e) {
            // لاگ کردن خطا برای خودمان
            \Log::error("Ghasedak Error: " . $e->getMessage());
            return response()->json(['message' => 'خطا در ارسال پیامک. لطفاً بعدا تلاش کنید.'], 500);
        }

        return response()->json(['message' => 'کد تایید با موفقیت ارسال شد.'], 200);
    }
    public function verify(Request $request)
    {
        // ۱. اعتبارسنجی ورودی‌ها (کد، شماره، و اطلاعات نوبت)
        $validator = Validator::make($request->all(), [
            'phone_number' => ['required', 'string', 'regex:/^09[0-9]{9}$/'],
            'code' => ['required', 'string', 'size:4'], // کد باید دقیقا ۴ رقم باشد
            'full_name' => ['required', 'string', 'max:255'],
            'service_id' => 'nullable|exists:services,id',
            'message' => 'nullable|string|max:500',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        // ۲. پیدا کردن آخرین کد ارسال شده برای این شماره که هنوز استفاده نشده
        $otp = Otp::where('phone_number', $request->phone_number)
            ->where('is_used', false)
            ->latest() // جدیدترین کد
            ->first();

        if (!$otp) {
            return response()->json(['message' => 'درخواست نامعتبر است یا کدی ارسال نشده.'], 404);
        }

        // ۳. بررسی انقضای کد (استفاده از جادوی $casts که یاد گرفتیم!)
        if ($otp->expires_at->isPast()) {
            $otp->update(['is_used' => true]); // کد را باطل کن
            return response()->json(['message' => 'کد تایید منقضی شده است. لطفاً کد جدید درخواست کنید.'], 410);
        }

        // ۴. بررسی صحت کد وارد شده توسط کاربر
        if ($otp->code !== $request->code) {
            return response()->json(['message' => 'کد تایید اشتباه است.'], 400);
        }

        // ۵. اگر همه چیز درست بود: کد را تایید  کن
        $otp->update(['is_used' => true]);

        // ۶. ثبت نهایی نوبت در دیتابیس
        $appointment = Appointment::create([
            'full_name' => $request->full_name,
            'phone_number' => $request->phone_number,
            'service_id' => $request->service_id,
            'message' => $request->message,
            'status' => 'pending',
        ]);

        return response()->json([
            'message' => 'نوبت شما با موفقیت ثبت شد. در اسرع وقت با شما تماس خواهیم گرفت.',
            'data' => $appointment
        ], 201);
    }
}
