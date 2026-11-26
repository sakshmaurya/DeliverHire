<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use App\Models\User;

class DeliverHireDatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Users
        $admin = User::firstOrCreate(
            ['email' => 'admin@deliverhire.com'],
            [
                'name' => 'System Administrator',
                'password' => Hash::make('password123'),
                'role' => 'admin',
                'phone' => '9876543210',
                'is_verified' => true,
            ]
        );

        $employerUser = User::firstOrCreate(
            ['email' => 'employer@quickexpress.com'],
            [
                'name' => 'Vikram Sharma',
                'password' => Hash::make('password123'),
                'role' => 'employer',
                'phone' => '9811223344',
                'is_verified' => true,
            ]
        );

        $candidateUser = User::firstOrCreate(
            ['email' => 'rahul.delivery@gmail.com'],
            [
                'name' => 'Rahul Verma',
                'password' => Hash::make('password123'),
                'role' => 'candidate',
                'phone' => '9899887766',
                'is_verified' => true,
            ]
        );

        // 2. Companies
        $companies = [
            [
                'user_id' => $employerUser->id,
                'company_name' => 'QuickExpress Logistics',
                'slug' => 'quickexpress-logistics',
                'industry' => 'E-Commerce & Courier Delivery',
                'website' => 'https://quickexpress.example.com',
                'logo_url' => 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=150&q=80',
                'city' => 'Delhi-NCR',
                'state' => 'Delhi',
                'address' => 'Okhla Industrial Area Phase III, New Delhi',
                'gstin' => '07AAAAA0000A1Z5',
                'verification_status' => 'verified',
                'active_jobs_count' => 4,
            ],
            [
                'user_id' => $employerUser->id,
                'company_name' => 'HyperBite Food Delivery',
                'slug' => 'hyperbite-food-delivery',
                'industry' => 'Online Food & Cloud Kitchens',
                'website' => 'https://hyperbite.example.com',
                'logo_url' => 'https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=150&q=80',
                'city' => 'Bengaluru',
                'state' => 'Karnataka',
                'address' => 'Koramangala 5th Block, Bengaluru',
                'gstin' => '29BBBBB1111B1Z2',
                'verification_status' => 'verified',
                'active_jobs_count' => 3,
            ],
            [
                'user_id' => $employerUser->id,
                'company_name' => 'ZippyMart Grocery Logistics',
                'slug' => 'zippymart-grocery',
                'industry' => 'Instant 10-Minute Grocery',
                'website' => 'https://zippymart.example.com',
                'logo_url' => 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=150&q=80',
                'city' => 'Mumbai',
                'state' => 'Maharashtra',
                'address' => 'Andheri East Logistics Hub, Mumbai',
                'gstin' => '27CCCCC2222C1Z8',
                'verification_status' => 'verified',
                'active_jobs_count' => 2,
            ]
        ];

        foreach ($companies as $comp) {
            DB::table('companies')->updateOrInsert(['slug' => $comp['slug']], array_merge($comp, ['created_at' => now(), 'updated_at' => now()]));
        }

        // 3. Candidate Profiles
        DB::table('candidate_profiles')->updateOrInsert(
            ['user_id' => $candidateUser->id],
            [
                'full_name' => 'Rahul Verma',
                'alternate_phone' => '9899887755',
                'gender' => 'Male',
                'date_of_birth' => '1998-06-15',
                'current_city' => 'Delhi-NCR',
                'preferred_locality' => 'Lajpat Nagar / Okhla / South Delhi',
                'highest_education' => '12th Pass',
                'experience_months' => 18,
                'has_bike' => true,
                'vehicle_type' => 'Motorcycle (Hero Splendor)',
                'has_driving_licence' => true,
                'driving_licence_number' => 'DL-0420180012345',
                'has_smartphone' => true,
                'preferred_shift' => 'Day Shift',
                'expected_salary_min' => 18000,
                'is_immediate_joiner' => true,
                'preferred_categories' => 'Food Delivery, E-commerce Delivery, Bike Partner',
                'bio' => 'Experienced two-wheeler delivery boy with 1.5 years experience in food and courier delivery. Well versed with South Delhi routes.',
                'created_at' => now(),
                'updated_at' => now()
            ]
        );

        // 4. Job Categories (Delivery-first + Future expansion categories)
        $categories = [
            ['name' => 'Delivery Boy', 'slug' => 'delivery-boy', 'icon' => 'Bike', 'is_delivery_focus' => true, 'display_order' => 1, 'description' => 'Local two-wheeler parcel and document delivery staff.'],
            ['name' => 'Bike Delivery Partner', 'slug' => 'bike-delivery-partner', 'icon' => 'Navigation', 'is_delivery_focus' => true, 'display_order' => 2, 'description' => 'On-demand delivery riders with own two-wheeler.'],
            ['name' => 'Food Delivery Executive', 'slug' => 'food-delivery-executive', 'icon' => 'Utensils', 'is_delivery_focus' => true, 'display_order' => 3, 'description' => 'Restaurant and cloud kitchen meal delivery staff.'],
            ['name' => 'E-commerce Delivery Associate', 'slug' => 'ecommerce-delivery-associate', 'icon' => 'Package', 'is_delivery_focus' => true, 'display_order' => 4, 'description' => 'Package delivery associates for online retail.'],
            ['name' => 'Grocery Delivery Partner', 'slug' => 'grocery-delivery-partner', 'icon' => 'ShoppingCart', 'is_delivery_focus' => true, 'display_order' => 5, 'description' => 'Instant grocery and dark store delivery riders.'],
            ['name' => 'Courier & Parcel Executive', 'slug' => 'courier-parcel-executive', 'icon' => 'Truck', 'is_delivery_focus' => true, 'display_order' => 6, 'description' => 'Inter-city express and door-to-door courier dispatch.'],
            ['name' => 'Warehouse & Dispatch Staff', 'slug' => 'warehouse-dispatch-staff', 'icon' => 'Boxes', 'is_delivery_focus' => true, 'display_order' => 7, 'description' => 'Sorting, staging and dispatch assistants for hubs.'],
            // Future categories
            ['name' => 'Telecaller & Support', 'slug' => 'telecaller-support', 'icon' => 'PhoneCall', 'is_delivery_focus' => false, 'display_order' => 8, 'description' => 'Inbound/outbound calling and customer service agents.'],
            ['name' => 'Security Guard', 'slug' => 'security-guard', 'icon' => 'Shield', 'is_delivery_focus' => false, 'display_order' => 9, 'description' => 'Facility, commercial and residential security staff.'],
            ['name' => 'Field Sales Executive', 'slug' => 'field-sales-executive', 'icon' => 'Users', 'is_delivery_focus' => false, 'display_order' => 10, 'description' => 'Feet-on-street merchant onboarding and retail sales.']
        ];

        foreach ($categories as $cat) {
            DB::table('job_categories')->updateOrInsert(['slug' => $cat['slug']], array_merge($cat, ['created_at' => now(), 'updated_at' => now()]));
        }

        // Subcategories
        $delCatId = DB::table('job_categories')->where('slug', 'delivery-boy')->value('id');
        if ($delCatId) {
            $subcats = [
                ['category_id' => $delCatId, 'name' => 'Full-Time Delivery Boy', 'slug' => 'full-time-delivery-boy'],
                ['category_id' => $delCatId, 'name' => 'Part-Time Delivery Boy', 'slug' => 'part-time-delivery-boy'],
                ['category_id' => $delCatId, 'name' => 'Weekend Rider', 'slug' => 'weekend-rider'],
            ];
            foreach ($subcats as $sc) {
                DB::table('job_subcategories')->updateOrInsert(['slug' => $sc['slug']], array_merge($sc, ['created_at' => now(), 'updated_at' => now()]));
            }
        }

        // 5. Delivery Jobs
        $quickCompany = DB::table('companies')->where('slug', 'quickexpress-logistics')->first();
        $hyperCompany = DB::table('companies')->where('slug', 'hyperbite-food-delivery')->first();
        $zippyCompany = DB::table('companies')->where('slug', 'zippymart-grocery')->first();

        $catEcom = DB::table('job_categories')->where('slug', 'ecommerce-delivery-associate')->value('id');
        $catFood = DB::table('job_categories')->where('slug', 'food-delivery-executive')->value('id');
        $catGroc = DB::table('job_categories')->where('slug', 'grocery-delivery-partner')->value('id');
        $catBike = DB::table('job_categories')->where('slug', 'bike-delivery-partner')->value('id');

        $jobs = [
            [
                'company_id' => $quickCompany ? $quickCompany->id : 1,
                'category_id' => $catEcom ?: 1,
                'title' => 'E-Commerce Delivery Executive (Bike Required)',
                'slug' => 'ecommerce-delivery-executive-delhi',
                'description' => "We are urgently hiring 25 Delivery Associates for our South Delhi e-commerce distribution hub.\n\nKey Responsibilities:\n- Deliver 40-50 small parcels within a 4-5 km cluster radius.\n- Collect cash-on-delivery payments through digital scanner or cash.\n- Maintain customer friendly conduct.\n\nPerks & Benefits:\n- Fixed salary + ₹4/km fuel allowance reimbursed weekly.\n- ₹15 per parcel bonus above target.\n- ESIC, PF and ₹3 Lakh accidental insurance included.",
                'vacancies' => 25,
                'city' => 'Delhi-NCR',
                'area_locality' => 'Okhla Phase 2, South Delhi',
                'pincode' => '110020',
                'salary_type' => 'monthly',
                'min_salary' => 18000,
                'max_salary' => 26000,
                'per_delivery_amount' => 15.00,
                'fuel_allowance_details' => '₹4.00 per KM + Weekly fuel disbursement card',
                'incentives_details' => 'Up to ₹6,000 monthly attendance and volume bonus',
                'employment_type' => 'Full-Time',
                'shift_type' => 'Day Shift',
                'working_hours' => '8:00 AM - 5:00 PM',
                'weekly_off_days' => 'Rotational 1 Day Off',
                'min_experience' => 'Fresher',
                'min_education' => '10th Pass',
                'two_wheeler_required' => true,
                'driving_licence_required' => true,
                'vehicle_ownership' => 'Candidate Owned',
                'smartphone_required' => true,
                'joining_timeline' => 'Immediate (within 24 hrs)',
                'contact_person' => 'Amit Sharma (HR)',
                'contact_phone' => '9811223344',
                'contact_whatsapp' => '9811223344',
                'status' => 'active',
                'is_featured' => true,
                'views_count' => 482,
                'applications_count' => 38,
            ],
            [
                'company_id' => $hyperCompany ? $hyperCompany->id : 1,
                'category_id' => $catFood ?: 1,
                'title' => 'Food Delivery Rider - Koramangala & HSR Layout',
                'slug' => 'food-delivery-rider-bengaluru',
                'description' => "Immediate openings for Food Delivery Riders in Koramangala & HSR Layout, Bengaluru.\n\nJob Highlights:\n- Flexible shift timings (Lunch 11am-4pm, Dinner 7pm-11pm or Full Day).\n- Peak hours surge incentives.\n- Weekly payouts every Wednesday directly to bank account.",
                'vacancies' => 40,
                'city' => 'Bengaluru',
                'area_locality' => 'Koramangala, Bengaluru',
                'pincode' => '560034',
                'salary_type' => 'monthly',
                'min_salary' => 22000,
                'max_salary' => 32000,
                'per_delivery_amount' => 45.00,
                'fuel_allowance_details' => 'Provided per order distance + rainy day bonus',
                'incentives_details' => '₹500 weekend login bonus + ₹2,000 joining bonus after 50 orders',
                'employment_type' => 'Full-Time',
                'shift_type' => 'Rotational',
                'working_hours' => '9 Hours (Choice of morning or evening shift)',
                'weekly_off_days' => 'Any 1 weekday',
                'min_experience' => 'Fresher',
                'min_education' => '8th Pass',
                'two_wheeler_required' => true,
                'driving_licence_required' => true,
                'vehicle_ownership' => 'Candidate Owned',
                'smartphone_required' => true,
                'joining_timeline' => 'Immediate',
                'contact_person' => 'Karthik R',
                'contact_phone' => '9845012345',
                'contact_whatsapp' => '9845012345',
                'status' => 'active',
                'is_featured' => true,
                'views_count' => 610,
                'applications_count' => 54,
            ],
            [
                'company_id' => $zippyCompany ? $zippyCompany->id : 1,
                'category_id' => $catGroc ?: 1,
                'title' => 'Instant Grocery Delivery Partner (Dark Store)',
                'slug' => 'grocery-delivery-partner-mumbai',
                'description' => "Join Mumbai's fastest growing 10-minute grocery network as a Delivery Partner.\n\nWork Profile:\n- Pick packed grocery bags from Dark Store in Andheri East.\n- Deliver within 2-3 kms cluster area.\n- Fast turnaround, no heavy lifting.",
                'vacancies' => 30,
                'city' => 'Mumbai',
                'area_locality' => 'Andheri East & MIDC',
                'pincode' => '400069',
                'salary_type' => 'monthly',
                'min_salary' => 20000,
                'max_salary' => 30000,
                'per_delivery_amount' => 35.00,
                'fuel_allowance_details' => 'Company EV Scooter available on rent or ₹3.5/km on own bike',
                'incentives_details' => 'Daily completion bonus of ₹250 on 20 deliveries',
                'employment_type' => 'Full-Time',
                'shift_type' => 'Day Shift',
                'working_hours' => '7:00 AM - 4:00 PM / 3:00 PM - 12:00 AM',
                'weekly_off_days' => '1 Day Rotational',
                'min_experience' => 'Fresher',
                'min_education' => '10th Pass',
                'two_wheeler_required' => true,
                'driving_licence_required' => true,
                'vehicle_ownership' => 'Either',
                'smartphone_required' => true,
                'joining_timeline' => 'Immediate',
                'contact_person' => 'Pooja Nair',
                'contact_phone' => '9820011223',
                'contact_whatsapp' => '9820011223',
                'status' => 'active',
                'is_featured' => false,
                'views_count' => 320,
                'applications_count' => 22,
            ],
            [
                'company_id' => $quickCompany ? $quickCompany->id : 1,
                'category_id' => $catBike ?: 1,
                'title' => 'Express Courier Delivery Executive',
                'slug' => 'courier-delivery-executive-hyderabad',
                'description' => "Courier package delivery across Madhapur, Hitec City and Gachibowli.\n\nMust have two wheeler and valid DL. Fuel and mobile recharge allowance given.",
                'vacancies' => 15,
                'city' => 'Hyderabad',
                'area_locality' => 'Hitec City / Madhapur',
                'pincode' => '500081',
                'salary_type' => 'monthly',
                'min_salary' => 17000,
                'max_salary' => 24000,
                'per_delivery_amount' => 20.00,
                'fuel_allowance_details' => 'Fixed ₹3,000 monthly petrol card',
                'incentives_details' => '₹1,500 monthly zero complaint bonus',
                'employment_type' => 'Full-Time',
                'shift_type' => 'Day Shift',
                'working_hours' => '9:30 AM - 6:30 PM',
                'weekly_off_days' => 'Sundays Fixed Off',
                'min_experience' => '6 Months+',
                'min_education' => '10th Pass',
                'two_wheeler_required' => true,
                'driving_licence_required' => true,
                'vehicle_ownership' => 'Candidate Owned',
                'smartphone_required' => true,
                'joining_timeline' => 'Within 3 Days',
                'contact_person' => 'Srinivas Rao',
                'contact_phone' => '9440123456',
                'contact_whatsapp' => '9440123456',
                'status' => 'active',
                'is_featured' => false,
                'views_count' => 290,
                'applications_count' => 18,
            ]
        ];

        foreach ($jobs as $job) {
            DB::table('job_postings')->updateOrInsert(['slug' => $job['slug']], array_merge($job, ['created_at' => now(), 'updated_at' => now()]));
        }

        // 6. Pricing Plans (Reference: Basic, Silver, Gold, Custom)
        $plans = [
            [
                'name' => 'Basic Plan',
                'slug' => 'basic-plan',
                'tier' => 'basic',
                'price' => 1899,
                'original_price' => 2799,
                'validity_days' => 30,
                'job_posts_count' => 1,
                'candidate_unlocks' => 40,
                'whatsapp_alerts_count' => 1,
                'top_featured_days' => 1,
                'unlimited_applications' => true,
                'is_popular' => false,
                'features_json' => json_encode([
                    '1 Active Job Post for 30 Days',
                    'Unlimited Direct Candidate Applications',
                    'Access to 40 Verified Candidate Contacts',
                    '1 Regional WhatsApp Notification Broadcast',
                    '1 Day Top-of-Board Featured Placement',
                    'Direct Phone & WhatsApp Calling to Candidates',
                    'Basic Applicant Tracking Dashboard'
                ])
            ],
            [
                'name' => 'Silver Plan',
                'slug' => 'silver-plan',
                'tier' => 'silver',
                'price' => 2499,
                'original_price' => 3599,
                'validity_days' => 30,
                'job_posts_count' => 2,
                'candidate_unlocks' => 85,
                'whatsapp_alerts_count' => 3,
                'top_featured_days' => 3,
                'unlimited_applications' => true,
                'is_popular' => true, // Most popular tier like Lokal
                'features_json' => json_encode([
                    '2 Active Job Posts for 30 Days',
                    'Unlimited Direct Candidate Applications',
                    'Access to 85 Verified Candidate Contacts',
                    '3 High-Priority WhatsApp Alerts to Delivery Riders',
                    '3 Days Top-of-Board Featured Placement',
                    'AI Screened Bike & DL Verified Candidates',
                    'Dedicated Account Manager Support via WhatsApp',
                    'Export Candidate Leads to Excel / CSV'
                ])
            ],
            [
                'name' => 'Gold Plan',
                'slug' => 'gold-plan',
                'tier' => 'gold',
                'price' => 3499,
                'original_price' => 4999,
                'validity_days' => 45,
                'job_posts_count' => 5,
                'candidate_unlocks' => 200,
                'whatsapp_alerts_count' => 6,
                'top_featured_days' => 7,
                'unlimited_applications' => true,
                'is_popular' => false,
                'features_json' => json_encode([
                    '5 Active Job Posts for 45 Days',
                    'Unlimited Direct Candidate Applications',
                    'Access to 200 Verified Candidate Contacts',
                    '6 High-Priority Geo-Targeted WhatsApp Blasts',
                    '7 Days Top-of-Board Super Boost Placement',
                    'Instant SMS & App Push Alerts to Nearby Riders',
                    'Priority Verification within 15 Minutes',
                    'Priority Recruitment Support & Candidate Shortlisting'
                ])
            ],
            [
                'name' => 'Custom Bulk Plan',
                'slug' => 'custom-bulk-plan',
                'tier' => 'custom',
                'price' => 9999,
                'original_price' => 14999,
                'validity_days' => 60,
                'job_posts_count' => 15,
                'candidate_unlocks' => 1000,
                'whatsapp_alerts_count' => 20,
                'top_featured_days' => 15,
                'unlimited_applications' => true,
                'is_popular' => false,
                'features_json' => json_encode([
                    '15+ Job Posts with Multi-City Support',
                    'Unlimited Applications across All Hubs',
                    '1000+ Verified Candidate Unlocks',
                    'Multi-City Bulk Recruitment Drive Assistance',
                    'Custom ATS API Integration',
                    'Dedicated Senior Account Specialist',
                    'Custom Invoicing with GST Credit'
                ])
            ]
        ];

        foreach ($plans as $p) {
            DB::table('pricing_plans')->updateOrInsert(['slug' => $p['slug']], array_merge($p, ['created_at' => now(), 'updated_at' => now()]));
        }

        // 7. Location Pricing (Multipliers for Tier 1 vs Tier 2 cities)
        $silverPlanId = DB::table('pricing_plans')->where('slug', 'silver-plan')->value('id');
        if ($silverPlanId) {
            $locPricings = [
                ['pricing_plan_id' => $silverPlanId, 'city_name' => 'Delhi-NCR', 'multiplier' => 1.00, 'final_price' => 2499],
                ['pricing_plan_id' => $silverPlanId, 'city_name' => 'Bengaluru', 'multiplier' => 1.05, 'final_price' => 2599],
                ['pricing_plan_id' => $silverPlanId, 'city_name' => 'Mumbai', 'multiplier' => 1.05, 'final_price' => 2599],
                ['pricing_plan_id' => $silverPlanId, 'city_name' => 'Hyderabad', 'multiplier' => 0.95, 'final_price' => 2349],
                ['pricing_plan_id' => $silverPlanId, 'city_name' => 'Tier 2 Cities (Lucknow, Jaipur, Indore)', 'multiplier' => 0.85, 'final_price' => 2099],
            ];
            foreach ($locPricings as $lp) {
                DB::table('location_pricing')->updateOrInsert(
                    ['pricing_plan_id' => $lp['pricing_plan_id'], 'city_name' => $lp['city_name']],
                    array_merge($lp, ['created_at' => now(), 'updated_at' => now()])
                );
            }
        }

        // 8. Sample Order & Active Subscription for employer
        $silverPlan = DB::table('pricing_plans')->where('slug', 'silver-plan')->first();
        if ($silverPlan) {
            $orderId = DB::table('orders')->insertGetId([
                'user_id' => $employerUser->id,
                'pricing_plan_id' => $silverPlan->id,
                'order_number' => 'ORD-DH-' . rand(100000, 999999),
                'amount' => $silverPlan->price,
                'discount_amount' => 0,
                'tax_amount' => intval($silverPlan->price * 0.18),
                'total_amount' => intval($silverPlan->price * 1.18),
                'city' => 'Delhi-NCR',
                'status' => 'completed',
                'payment_method' => 'UPI / NetBanking (Razorpay)',
                'transaction_id' => 'pay_' . substr(md5(uniqid()), 0, 14),
                'created_at' => now()->subDays(3),
                'updated_at' => now()->subDays(3)
            ]);

            DB::table('subscriptions')->insert([
                'user_id' => $employerUser->id,
                'pricing_plan_id' => $silverPlan->id,
                'order_id' => $orderId,
                'job_posts_remaining' => 2,
                'candidate_unlocks_remaining' => 81,
                'whatsapp_alerts_remaining' => 3,
                'starts_at' => now()->subDays(3),
                'expires_at' => now()->addDays(27),
                'status' => 'active',
                'created_at' => now()->subDays(3),
                'updated_at' => now()->subDays(3)
            ]);
        }

        // 9. Sample Job Application
        $firstJob = DB::table('job_postings')->where('slug', 'ecommerce-delivery-executive-delhi')->first();
        if ($firstJob) {
            DB::table('job_applications')->updateOrInsert(
                ['job_posting_id' => $firstJob->id, 'user_id' => $candidateUser->id],
                [
                    'status' => 'shortlisted',
                    'cover_note' => 'I have a Hero Splendor bike with valid DL and insurance. Can join tomorrow.',
                    'recruiter_notes' => 'Spoke over WhatsApp. Candidate looks very reliable and lives 3km from hub.',
                    'interview_at' => now()->addDays(1)->setHour(11)->setMinute(0),
                    'created_at' => now()->subDay(),
                    'updated_at' => now()
                ]
            );

            DB::table('saved_jobs')->updateOrInsert(
                ['user_id' => $candidateUser->id, 'job_posting_id' => $firstJob->id],
                ['created_at' => now(), 'updated_at' => now()]
            );
        }

        // 10. FAQs
        $faqs = [
            [
                'category' => 'employer',
                'question' => 'How quickly will I start receiving delivery candidate calls?',
                'answer' => 'Most employers receive their first screened applicant contact within 15 to 30 minutes of posting a job. Delivery riders in your target pincodes receive instant notifications via WhatsApp and in-app alerts.',
                'display_order' => 1
            ],
            [
                'category' => 'employer',
                'question' => 'How does DeliverHire verify bike and driving licence details?',
                'answer' => 'Candidates specify whether they own a two-wheeler, have an active driving licence, and smartphone during signup. Our screening pipeline verifies DL details and filters candidates before they reach your dashboard.',
                'display_order' => 2
            ],
            [
                'category' => 'employer',
                'question' => 'Can I hire delivery staff in bulk across multiple locations?',
                'answer' => 'Yes! Our Silver, Gold, and Custom Bulk plans allow multi-city postings. If you need 50 to 500+ riders across clusters, our dedicated Bulk Recruitment team conducts targeted localized drives.',
                'display_order' => 3
            ],
            [
                'category' => 'candidate',
                'question' => 'Are there any registration fees or charges for job seekers?',
                'answer' => 'No, DeliverHire is 100% free for delivery boys, riders, and candidates. You never have to pay anyone to find a job or attend an interview.',
                'display_order' => 4
            ],
            [
                'category' => 'candidate',
                'question' => 'What documents do I need to start working as a delivery boy?',
                'answer' => 'Typically you will need: Aadhaar Card, PAN Card, Driving Licence, Bike Registration Certificate (RC) if using own vehicle, and active bank account details for salary payouts.',
                'display_order' => 5
            ],
            [
                'category' => 'pricing',
                'question' => 'What payment methods do you accept for employer plans?',
                'answer' => 'We accept all major payment modes including UPI (Google Pay, PhonePe, Paytm), Credit/Debit Cards, Net Banking, and GST-compliant corporate invoices.',
                'display_order' => 6
            ]
        ];

        foreach ($faqs as $faq) {
            DB::table('faqs')->updateOrInsert(['question' => $faq['question']], array_merge($faq, ['is_active' => true, 'created_at' => now(), 'updated_at' => now()]));
        }

        // 11. Testimonials
        $testimonials = [
            [
                'author_name' => 'Rajesh Goel',
                'role_title' => 'Operations Head',
                'company_name' => 'FlashDrop Logistics (Delhi)',
                'avatar_url' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
                'quote' => 'We hired 35 delivery executives for our Diwali rush within just 4 days through DeliverHire. The filter for candidates with own bike and DL saved our team hours of manual calling.',
                'rating' => 5,
                'hiring_category' => 'E-commerce Delivery',
                'display_order' => 1
            ],
            [
                'author_name' => 'Sunita Krishnan',
                'role_title' => 'Fleet HR Lead',
                'company_name' => 'FreshDaily Kitchens (Bengaluru)',
                'avatar_url' => 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
                'quote' => 'The WhatsApp blast feature in the Silver Plan is incredible. Within 2 hours of posting our Koramangala cloud kitchen opening, we had 18 riders ready for orientation.',
                'rating' => 5,
                'hiring_category' => 'Food Delivery',
                'display_order' => 2
            ],
            [
                'author_name' => 'Anand Deshmukh',
                'role_title' => 'City Manager',
                'company_name' => 'SpeedKart Grocery (Mumbai)',
                'avatar_url' => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
                'quote' => 'Best hiring platform for delivery boys in tier-1 and tier-2 cities. Candidates are local, verified, and actually show up for the joining shift.',
                'rating' => 5,
                'hiring_category' => 'Grocery Delivery',
                'display_order' => 3
            ]
        ];

        foreach ($testimonials as $t) {
            DB::table('testimonials')->updateOrInsert(['author_name' => $t['author_name']], array_merge($t, ['is_active' => true, 'created_at' => now(), 'updated_at' => now()]));
        }
    }
}

