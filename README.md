# DeliverHire — India's Delivery-First Job Hiring Platform
> Inspired by the UI/UX, page structure, interactions, and business model of Lokal (hire.getlokalapp.com). Built with React + TypeScript + Tailwind CSS + Framer Motion on the frontend, and Laravel + PHP + MySQL on the backend.

---

## 1. Executive Summary

**DeliverHire** (tagline: *"India's Delivery Hiring Platform — Helping Businesses Hire Delivery Staff 10x Faster"*) connects quick-commerce networks, e-commerce giants, cloud kitchens, and courier fleets with verified delivery riders. 

The platform features:
- **Delivery-First UX**: Dedicated job creation and screening fields (Bike/Scooter ownership, Driving Licence verification, Smartphone requirement, Fuel/Petrol allowance reimbursement, per-delivery bonuses, shift hours, weekly offs, immediate joiner badges).
- **Three-Tier Monetization Engine**: Basic, Silver (Most Popular), Gold, and Custom Enterprise Bulk plans with dynamic city tier multipliers (Delhi-NCR, Bengaluru, Mumbai, Hyderabad, Pune, Tier 2/3 cities).
- **Future-Ready Extensibility**: Dynamic database-driven category and attribute engine (`job_categories`, `job_subcategories`, `job_attributes`, `job_attribute_values`) allowing administrators to add non-delivery roles (Telecallers, Security Guards, Warehouse Staff, Drivers, Retail) without rewriting code.

---

## 2. Complete Website Sitemap & Implemented Pages

### A. Public Website
1. **Home / Landing Page** (`/`): Delivery-first hero, statistics bar, 12+ delivery categories, 3-step employer hiring guide, live featured delivery openings, comparison vs traditional job boards, fleet manager testimonials, categorized FAQ accordion, high-conversion CTA banner.
2. **Delivery Job Board** (`/jobs`): Search with real-time filters (City, Locality, Delivery Role, Shift, Own Bike compulsory, Fuel allowance included).
3. **Job Details Page** (`/jobs/:id`): Full delivery specifications (Salary range, per-delivery bonus, fuel card allowance, vehicle ownership, DL verification, shift timings, employer profile, quick application modal, similar jobs).
4. **Dynamic Pricing Page** (`/pricing`): City tier selector, Basic / Silver / Gold / Custom plans, volume discount calculator, GST breakdown, interactive checkout modal.
5. **Bulk Hiring Enterprise Page** (`/bulk-hiring`): Mass recruitment drives (50 to 500+ riders in 7 days), dedicated SLA quotation form.
6. **Hiring Solutions** (`/solutions`): Tailored solutions for Quick-Commerce Dark Stores, Food Delivery Kitchens, E-Commerce Retail, Express Couriers, and Warehouses.
7. **How It Works** (`/how-it-works`): Interactive dual-guide for Employers (Post -> Broadcast -> Onboard) and Delivery Riders (Profile -> Browse -> Connect).
8. **Candidate Landing Page** (`/candidates`): Dedicated rider landing page with weekly payout highlights and 30-second registration.
9. **About Us** (`/about`): Mission, scale, leadership, and operational footprint across 35+ Indian cities.
10. **Contact & Enterprise Inquiries** (`/contact`): National offices, recruiter hotline, and contact message form.
11. **Help Center & FAQs** (`/faq`): Searchable categorized FAQs for employers, riders, and pricing.
12. **Legal Pages**: Terms & Conditions (`/terms`), Privacy Policy (`/privacy-policy`), Refund & Cancellation Policy (`/refund-policy`).

### B. Authentication
13. **Unified Login** (`/login`): Toggle between Password Login and Quick Phone OTP Login; includes 1-click demo login buttons for Employer, Candidate, and Admin.
14. **Employer Registration** (`/register`): Business onboarding with Company name, GSTIN, and city.
15. **Candidate Rider Registration** (`/candidate/register`): Fast phone registration with two-wheeler and driving licence check.
16. **OTP Verification** (`/otp-verify`): 6-digit verification with development simulator code (`123456`).
17. **Forgot Password** (`/forgot-password`): Account recovery workflow.

### C. Employer Portal (`/employer/*`)
18. **Employer Dashboard** (`/employer/dashboard`): Active jobs, vacancies, applicants received, shortlisted count, remaining plan credits, recent applicants table.
19. **Create Delivery Job** (`/employer/jobs/create`): Comprehensive 24-field delivery wizard (vehicle ownership, DL requirement, fuel allowance details, per-delivery incentives, shifts, education, locality, vacancies).
20. **Manage Jobs** (`/employer/jobs`): Status tabs (All, Active, Paused, Draft), applicant counters, pause/activate toggles, delete action.
21. **Job Applicants Pipeline** (`/employer/jobs/:id/applicants`): Status pipeline (Applied, Shortlisted, Interview Scheduled, Hired, Rejected), candidate vehicle credentials, direct Call and WhatsApp triggers.
22. **Verified Candidate Pool** (`/employer/candidates`): Talent database search with vehicle and city filters.
23. **Pricing & Subscriptions** (`/employer/pricing`): Upgrade plan and view remaining post/contact credits.
24. **Order History** (`/employer/orders`): Transaction receipts, GST invoices, and order status.
25. **Company Profile** (`/employer/company`): Verification badge, GSTIN, and facility address.

### D. Candidate Portal (`/candidate/*`)
26. **Candidate Dashboard** (`/candidate/dashboard`): Profile completeness, recommended jobs in rider's city, application tracker stats.
27. **Rider Profile** (`/candidate/profile`): Two-wheeler model, driving licence number, smartphone ownership, preferred shift, minimum expected salary.
28. **My Applications** (`/candidate/applications`): Live status stepper (Applied -> Viewed -> Shortlisted -> Interview Scheduled -> Hired).
29. **Saved Jobs** (`/candidate/saved-jobs`): Bookmarked delivery openings.

### E. Admin Panel (`/admin/*`)
30. **Admin Dashboard** (`/admin/dashboard`): Platform KPIs, gross monetization revenue, active jobs, employer and candidate counters.
31. **Job Moderation** (`/admin/jobs`): Inspect openings, assign Top Featured boost badges, manage job status.
32. **Employer Accounts** (`/admin/employers`): Company verification and compliance audit.
33. **Candidate Database** (`/admin/candidates`): Rider verification inspection.
34. **Dynamic Category Engine** (`/admin/categories`): Create new categories and subcategories (crucial for multi-category expansion).
35. **Pricing Management** (`/admin/pricing`): Edit plan prices, validity, and contact unlock quantities.
36. **Revenue & Orders** (`/admin/orders`): Financial ledger and payment method audit.
37. **Customer Inquiries** (`/admin/enquiries`): Enterprise lead tracker and public FAQ manager.

---

## 3. Technology Stack

- **Frontend**: React 18, Vite 6, TypeScript, Tailwind CSS, Framer Motion, Lucide React, React Router DOM, Axios.
- **Backend**: Laravel 13, PHP 8.4, Laravel Sanctum, RESTful API Controllers, Eloquent ORM, Seeders, Form Validation.
- **Database**: MySQL (production-ready dump provided in `backend/database/deliverhire_mysql_dump.sql`) / SQLite (zero-config turnkey local development).
- **Brand Palette**:
  - Primary Orange: `#F97316`
  - Dark Orange: `#EA580C`
  - Accent Tint: `#FFEDD5`
  - Slate Dark: `#0F172A`
  - Success Green: `#16A34A`

---

## 4. Quick Start & Local Setup

### Backend Setup (Laravel)
```bash
cd backend

# 1. Environment configuration
cp .env.example .env

# 2. Database migrations & Seeders
php artisan migrate
php artisan db:seed

# 3. Start API Server (Runs on port 8000)
php artisan serve
```

*Note on MySQL*: To connect to a local MySQL server, open `backend/.env` and update:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=deliverhire
DB_USERNAME=root
DB_PASSWORD=your_password
```
Alternatively, import the pre-seeded dump:
```bash
mysql -u root deliverhire < database/deliverhire_mysql_dump.sql
```

### Frontend Setup (React + Vite)
```bash
cd frontend
npm install
npm run dev       # Runs on http://127.0.0.1:5173
npm run build
```

### Mobile App (React Native CLI — Android & iOS)
```bash
cd mobile-app
npm install
npx react-native start         # Start Metro bundler (port 8081)
npx react-native run-android   # Run on Android Emulator / Device
# iOS (macOS + Xcode required):
# cd ios && pod install && cd .. && npx react-native run-ios
```

---

## 4.5 Project Structure

```text
Lokal-Jobs/
├── backend/      # Laravel 13 + PHP 8.4 REST API, Sanctum Auth, SQLite/MySQL
├── frontend/     # React 18 + Vite + TypeScript + Tailwind CSS (Public, Employer, Admin)
├── mobile-app/   # Pure React Native CLI 0.88.1 (Native android/ & ios/ folders)
└── README.md
```

---

## 5. Demo Credentials (Turnkey Testing)

| Role | Email / Phone | Password | Features Accessible |
|---|---|---|---|
| **Employer** | `employer@quickexpress.com` / `9811223344` | `password123` | Post delivery jobs, manage openings, shortlist riders, upgrade plans, view orders |
| **Candidate** | `rahul.delivery@gmail.com` / `9899887766` | `password123` | Apply for jobs, track application status, edit vehicle & DL credentials, bookmark openings |
| **Admin** | `admin@deliverhire.com` / `9876543210` | `password123` | Moderate jobs, assign featured badges, manage dynamic categories, edit pricing plans, audit revenue |

*(You can also use the 1-click Demo buttons on the `/login` page for instantaneous login without typing).*

---

## 6. API Route Reference (`/api/v1/*`)

- **Auth**: `POST /auth/register`, `POST /auth/login`, `POST /auth/send-otp`, `POST /auth/verify-otp`, `GET /auth/me`, `POST /auth/logout`
- **Public**: `GET /jobs`, `GET /jobs/{id}`, `GET /pricing/plans`, `POST /pricing/calculate`, `GET /categories`, `GET /locations`, `GET /faqs`, `GET /testimonials`, `POST /enquiries`
- **Candidate**: `GET /candidate/dashboard`, `GET /candidate/profile`, `PUT /candidate/profile`, `GET /candidate/applications`, `GET /candidate/saved-jobs`, `POST /jobs/{id}/apply`, `POST /jobs/{id}/save`
- **Employer**: `GET /employer/dashboard`, `GET /employer/jobs`, `POST /employer/jobs`, `PUT /employer/jobs/{id}`, `PATCH /employer/jobs/{id}/status`, `DELETE /employer/jobs/{id}`, `GET /employer/jobs/{id}/applicants`, `PATCH /employer/applications/{id}/status`, `GET /employer/candidates`, `POST /employer/orders`, `GET /employer/orders`, `PUT /employer/company`
- **Admin**: `GET /admin/dashboard`, `GET /admin/employers`, `PATCH /admin/employers/{id}/verify`, `GET /admin/candidates`, `GET /admin/jobs`, `PATCH /admin/jobs/{id}/feature`, `PATCH /admin/jobs/{id}/status`, `GET/POST /admin/categories`, `GET/PUT /admin/pricing`, `GET /admin/orders`, `GET/PATCH /admin/enquiries`, `CRUD /admin/faqs`

