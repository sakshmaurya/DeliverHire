<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Notification extends Model
{
    protected $fillable = [
        'user_id',
        'title',
        'message',
        'type',
        'dedupe_key',
        'target_url',
        'read_at',
    ];

    protected $casts = [
        'read_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public static function notifyOnce(
        int $userId,
        string $title,
        string $message,
        string $type = 'general',
        ?string $dedupeKey = null,
        ?string $targetUrl = null
    ): self {
        if ($dedupeKey) {
            return self::firstOrCreate(
                ['user_id' => $userId, 'dedupe_key' => $dedupeKey],
                ['title' => $title, 'message' => $message, 'type' => $type, 'target_url' => $targetUrl]
            );
        }

        return self::create([
            'user_id' => $userId,
            'title' => $title,
            'message' => $message,
            'type' => $type,
            'target_url' => $targetUrl,
        ]);
    }
}

