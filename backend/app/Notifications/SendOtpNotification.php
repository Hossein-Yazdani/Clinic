<?php

namespace App\Notifications;

use Carbon\Carbon;
use Ghasedak\DataTransferObjects\Request\InputDTO;
use Ghasedak\DataTransferObjects\Request\ReceptorDTO;
use Ghasedaksms\GhasedaksmsLaravel\Message\GhasedaksmsVerifyLookUp;
use Ghasedaksms\GhasedaksmsLaravel\Notification\GhasedaksmsBaseNotification;
use Illuminate\Bus\Queueable;

class SendOtpNotification extends GhasedaksmsBaseNotification
{
    use Queueable;

    public function __construct(public string $code)
    {
    }

    public function toGhasedaksms($notifiable): GhasedaksmsVerifyLookUp
    {
        $message = new GhasedaksmsVerifyLookUp();

        // تنظیم زمان ارسال
        $message->setSendDate(Carbon::now());

        // تنظیم گیرنده (شماره موبایلی که از کنترلر می‌آید)
        $message->setReceptors([
            new ReceptorDTO($notifiable->routes['mobile'], 'client_reference_id')
        ]);

        // نام قالب OTP که پنل قاصدک  (مثلا verify)
        $message->setTemplateName('Ghasedak');

        // پارامترهای قالب (متغیری که داخل پیامک قاصدک تعریف کرده‌اید)
        $message->setInputs([
            new InputDTO('code', $this->code)
        ]);

        return $message;
    }
}
