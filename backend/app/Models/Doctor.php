<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Casts\Attribute;

class Doctor extends Model
{
    protected $fillable = ['name', 'specialty', 'bio', 'image'];

    // این یک Accessor است: هر وقت خواستیم image را بخوانیم، لاراول خودش آدرس کامل را می‌سازد
    protected function image(): Attribute
    {
        return Attribute::make(
            get: fn ($value) => $value ? url('storage/' . $value) : null,
        );
    }

    // برای اینکه ری‌اکت بتواند آدرس کامل را در یک فیلد جداگانه بگیرد (اختیاری اما تمیزتر)
    protected $appends = ['image_url'];

    protected function imageUrl(): Attribute
    {
        return Attribute::make(
            get: fn () => $this->image,
        );
    }
}
