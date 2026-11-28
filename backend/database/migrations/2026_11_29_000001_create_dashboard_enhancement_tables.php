<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('interviews')) {
            Schema::create('interviews', function (Blueprint $table) {
                $table->id();
                $table->foreignId('job_application_id')->constrained('job_applications')->cascadeOnDelete();
                $table->foreignId('employer_id')->constrained('users')->cascadeOnDelete();
                $table->foreignId('candidate_id')->constrained('users')->cascadeOnDelete();
                $table->dateTime('scheduled_at');
                $table->enum('mode', ['online', 'offline', 'phone'])->default('phone');
                $table->string('location_or_link')->nullable();
                $table->text('notes')->nullable();
                $table->enum('status', ['scheduled', 'rescheduled', 'completed', 'cancelled'])->default('scheduled');
                $table->enum('outcome', ['pending', 'passed', 'failed', 'no_show'])->default('pending');
                $table->timestamps();
            });
        }

        if (!Schema::hasTable('notifications')) {
            Schema::create('notifications', function (Blueprint $table) {
                $table->id();
                $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
                $table->string('title');
                $table->text('message');
                $table->string('type')->default('general');
                $table->string('dedupe_key')->nullable();
                $table->string('target_url')->nullable();
                $table->timestamp('read_at')->nullable();
                $table->timestamps();

                $table->unique(['user_id', 'dedupe_key']);
            });
        }

        if (!Schema::hasTable('job_alerts')) {
            Schema::create('job_alerts', function (Blueprint $table) {
                $table->id();
                $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
                $table->string('preferred_city')->nullable();
                $table->json('preferred_categories')->nullable();
                $table->boolean('is_active')->default(true);
                $table->timestamps();

                $table->unique('user_id');
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('job_alerts');
        Schema::dropIfExists('notifications');
        Schema::dropIfExists('interviews');
    }
};

