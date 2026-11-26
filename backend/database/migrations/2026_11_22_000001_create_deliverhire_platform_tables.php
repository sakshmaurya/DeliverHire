<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // 1. Extend or modify users table columns if not present
        Schema::table('users', function (Blueprint $table) {
            if (!Schema::hasColumn('users', 'role')) {
                $table->string('role', 30)->default('candidate')->after('email'); // admin, employer, candidate
            }
            if (!Schema::hasColumn('users', 'phone')) {
                $table->string('phone', 20)->nullable()->unique()->after('role');
            }
            if (!Schema::hasColumn('users', 'is_verified')) {
                $table->boolean('is_verified')->default(false)->after('phone');
            }
            if (!Schema::hasColumn('users', 'avatar_url')) {
                $table->string('avatar_url')->nullable()->after('is_verified');
            }
        });

        // 2. Companies (Employers)
        Schema::create('companies', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->string('company_name');
            $table->string('slug')->unique();
            $table->string('industry')->default('Delivery & Logistics');
            $table->string('website')->nullable();
            $table->string('logo_url')->nullable();
            $table->string('city');
            $table->string('state')->default('All India');
            $table->text('address')->nullable();
            $table->string('gstin')->nullable();
            $table->string('pan')->nullable();
            $table->enum('verification_status', ['pending', 'verified', 'rejected'])->default('verified');
            $table->integer('active_jobs_count')->default(0);
            $table->timestamps();
        });

        // 3. Candidate Profiles
        Schema::create('candidate_profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->string('full_name');
            $table->string('alternate_phone')->nullable();
            $table->string('gender')->nullable();
            $table->date('date_of_birth')->nullable();
            $table->string('current_city')->default('Delhi-NCR');
            $table->string('preferred_locality')->nullable();
            $table->string('highest_education')->default('10th Pass');
            $table->integer('experience_months')->default(0);
            
            // Delivery-specific attributes
            $table->boolean('has_bike')->default(true);
            $table->string('vehicle_type')->default('Motorcycle / Scooter'); // Motorcycle, Scooter, Electric Bike, Bicycle, Commercial Van
            $table->boolean('has_driving_licence')->default(true);
            $table->string('driving_licence_number')->nullable();
            $table->boolean('has_smartphone')->default(true);
            $table->string('preferred_shift')->default('Day Shift'); // Day Shift, Night Shift, Flexible, Rotational
            $table->integer('expected_salary_min')->default(15000);
            $table->boolean('is_immediate_joiner')->default(true);
            $table->string('preferred_categories')->default('Delivery Boy, Food Delivery, E-commerce');
            $table->string('resume_path')->nullable();
            $table->text('bio')->nullable();
            $table->timestamps();
        });

        // 4. Job Categories (Future-ready multi-category dynamic structure)
        Schema::create('job_categories', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('icon')->default('Truck');
            $table->text('description')->nullable();
            $table->boolean('is_delivery_focus')->default(true);
            $table->boolean('is_active')->default(true);
            $table->integer('display_order')->default(0);
            $table->timestamps();
        });

        // 5. Job Subcategories
        Schema::create('job_subcategories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained('job_categories')->onDelete('cascade');
            $table->string('name');
            $table->string('slug');
            $table->text('description')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // 6. Job Attributes (Dynamic field definitions per category)
        Schema::create('job_attributes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->nullable()->constrained('job_categories')->onDelete('cascade');
            $table->string('attribute_key'); // e.g. vehicle_required, driving_licence_required, fuel_allowance
            $table->string('label');
            $table->string('field_type')->default('text'); // text, number, select, boolean, checkbox
            $table->json('options_json')->nullable();
            $table->boolean('is_required')->default(false);
            $table->timestamps();
        });

        // 7. Job Postings (Delivery & General)
        Schema::create('job_postings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('company_id')->constrained('companies')->onDelete('cascade');
            $table->foreignId('category_id')->constrained('job_categories')->onDelete('cascade');
            $table->foreignId('subcategory_id')->nullable()->constrained('job_subcategories')->onDelete('set null');
            $table->string('title');
            $table->string('slug');
            $table->text('description');
            $table->integer('vacancies')->default(5);
            
            // Location
            $table->string('city');
            $table->string('area_locality');
            $table->string('pincode', 10)->nullable();
            
            // Compensation
            $table->string('salary_type')->default('monthly'); // monthly, per_delivery, hourly
            $table->integer('min_salary')->default(15000);
            $table->integer('max_salary')->default(25000);
            $table->decimal('per_delivery_amount', 8, 2)->nullable();
            $table->string('fuel_allowance_details')->nullable(); // e.g. "₹3.50/km extra + Monthly fuel card"
            $table->string('incentives_details')->nullable(); // e.g. "Up to ₹5,000 performance incentive + ₹2,000 joining bonus"
            
            // Work Structure
            $table->string('employment_type')->default('Full-Time'); // Full-Time, Part-Time, Gig / Flexible
            $table->string('shift_type')->default('Day Shift'); // Day Shift, Night Shift, Rotational
            $table->string('working_hours')->default('9 AM - 6 PM (9 Hours)');
            $table->string('weekly_off_days')->default('1 Day (Rotational)');
            
            // Requirements (Delivery specific)
            $table->string('min_experience')->default('Fresher'); // Fresher, 6 Months+, 1-2 Years, 2+ Years
            $table->string('min_education')->default('10th Pass'); // 8th Pass, 10th Pass, 12th Pass, Graduate
            $table->boolean('two_wheeler_required')->default(true);
            $table->boolean('driving_licence_required')->default(true);
            $table->string('vehicle_ownership')->default('Candidate Owned'); // Candidate Owned, Company Provided, Either
            $table->boolean('smartphone_required')->default(true);
            $table->string('joining_timeline')->default('Immediate'); // Immediate, Within 3 Days, Within 1 Week
            
            // Contact & Status
            $table->string('contact_person')->nullable();
            $table->string('contact_phone')->nullable();
            $table->string('contact_whatsapp')->nullable();
            $table->enum('status', ['draft', 'active', 'paused', 'closed'])->default('active');
            $table->boolean('is_featured')->default(false);
            $table->timestamp('featured_until')->nullable();
            $table->integer('views_count')->default(0);
            $table->integer('applications_count')->default(0);
            $table->timestamps();
        });

        // 8. Dynamic Attribute Values (EAV pattern for future non-delivery categories)
        Schema::create('job_attribute_values', function (Blueprint $table) {
            $table->id();
            $table->foreignId('job_posting_id')->constrained('job_postings')->onDelete('cascade');
            $table->foreignId('job_attribute_id')->constrained('job_attributes')->onDelete('cascade');
            $table->text('attribute_value')->nullable();
            $table->timestamps();
        });

        // 9. Job Applications
        Schema::create('job_applications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('job_posting_id')->constrained('job_postings')->onDelete('cascade');
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade'); // candidate user
            $table->enum('status', ['applied', 'viewed', 'shortlisted', 'interview_scheduled', 'rejected', 'hired'])->default('applied');
            $table->text('cover_note')->nullable();
            $table->text('recruiter_notes')->nullable();
            $table->dateTime('interview_at')->nullable();
            $table->timestamps();
        });

        // 10. Saved Jobs
        Schema::create('saved_jobs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('job_posting_id')->constrained('job_postings')->onDelete('cascade');
            $table->timestamps();
            $table->unique(['user_id', 'job_posting_id']);
        });

        // 11. Pricing Plans (Reference: Basic, Silver, Gold, Custom)
        Schema::create('pricing_plans', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('tier')->default('silver'); // basic, silver, gold, custom
            $table->integer('price');
            $table->integer('original_price')->nullable();
            $table->integer('validity_days')->default(30);
            $table->integer('job_posts_count')->default(1);
            $table->integer('candidate_unlocks')->default(75);
            $table->integer('whatsapp_alerts_count')->default(3);
            $table->integer('top_featured_days')->default(2);
            $table->boolean('unlimited_applications')->default(true);
            $table->boolean('is_popular')->default(false);
            $table->boolean('is_active')->default(true);
            $table->json('features_json')->nullable();
            $table->timestamps();
        });

        // 12. Location Pricing (Regional pricing customization)
        Schema::create('location_pricing', function (Blueprint $table) {
            $table->id();
            $table->foreignId('pricing_plan_id')->constrained('pricing_plans')->onDelete('cascade');
            $table->string('city_name');
            $table->decimal('multiplier', 5, 2)->default(1.00);
            $table->integer('final_price')->nullable();
            $table->timestamps();
        });

        // 13. Orders
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade'); // employer
            $table->foreignId('pricing_plan_id')->nullable()->constrained('pricing_plans')->onDelete('set null');
            $table->string('order_number')->unique();
            $table->integer('amount');
            $table->integer('discount_amount')->default(0);
            $table->integer('tax_amount')->default(0);
            $table->integer('total_amount');
            $table->string('city')->default('Delhi-NCR');
            $table->enum('status', ['pending', 'completed', 'failed', 'cancelled'])->default('completed');
            $table->string('payment_method')->default('Razorpay');
            $table->string('transaction_id')->nullable();
            $table->timestamps();
        });

        // 14. Subscriptions / Credits
        Schema::create('subscriptions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('pricing_plan_id')->constrained('pricing_plans')->onDelete('cascade');
            $table->foreignId('order_id')->nullable()->constrained('orders')->onDelete('set null');
            $table->integer('job_posts_remaining')->default(1);
            $table->integer('candidate_unlocks_remaining')->default(75);
            $table->integer('whatsapp_alerts_remaining')->default(3);
            $table->timestamp('starts_at');
            $table->timestamp('expires_at');
            $table->enum('status', ['active', 'expired', 'exhausted'])->default('active');
            $table->timestamps();
        });

        // 15. FAQs
        Schema::create('faqs', function (Blueprint $table) {
            $table->id();
            $table->string('category')->default('general'); // employer, candidate, pricing, general
            $table->text('question');
            $table->text('answer');
            $table->integer('display_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // 16. Testimonials
        Schema::create('testimonials', function (Blueprint $table) {
            $table->id();
            $table->string('author_name');
            $table->string('role_title');
            $table->string('company_name');
            $table->string('avatar_url')->nullable();
            $table->text('quote');
            $table->integer('rating')->default(5);
            $table->string('hiring_category')->default('Delivery Executive');
            $table->integer('display_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // 17. Contact & Bulk Hiring Enquiries
        Schema::create('contact_enquiries', function (Blueprint $table) {
            $table->id();
            $table->string('full_name');
            $table->string('email');
            $table->string('phone');
            $table->string('company_name')->nullable();
            $table->string('city')->nullable();
            $table->string('enquiry_type')->default('general'); // general, bulk_hiring, enterprise_sales
            $table->integer('hiring_volume')->nullable();
            $table->text('message');
            $table->enum('status', ['new', 'contacted', 'resolved'])->default('new');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('contact_enquiries');
        Schema::dropIfExists('testimonials');
        Schema::dropIfExists('faqs');
        Schema::dropIfExists('subscriptions');
        Schema::dropIfExists('orders');
        Schema::dropIfExists('location_pricing');
        Schema::dropIfExists('pricing_plans');
        Schema::dropIfExists('saved_jobs');
        Schema::dropIfExists('job_applications');
        Schema::dropIfExists('job_attribute_values');
        Schema::dropIfExists('job_postings');
        Schema::dropIfExists('job_attributes');
        Schema::dropIfExists('job_subcategories');
        Schema::dropIfExists('job_categories');
        Schema::dropIfExists('candidate_profiles');
        Schema::dropIfExists('companies');
    }
};

