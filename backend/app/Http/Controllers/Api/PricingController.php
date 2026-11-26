<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PricingPlan;
use App\Models\LocationPricing;
use Illuminate\Http\Request;

class PricingController extends Controller
{
    /**
     * Get pricing plans with optional city rate adjustments
     */
    public function index(Request $request)
    {
        $city = $request->input('city', 'Delhi-NCR');
        $plans = PricingPlan::where('is_active', true)->orderBy('price')->get();

        $processedPlans = $plans->map(function ($plan) use ($city) {
            $locPrice = LocationPricing::where('pricing_plan_id', $plan->id)
                ->where('city_name', $city)
                ->first();

            $price = $locPrice ? $locPrice->final_price : $plan->price;
            $discountPct = $plan->original_price ? round((($plan->original_price - $price) / $plan->original_price) * 100) : 0;

            return [
                'id' => $plan->id,
                'name' => $plan->name,
                'slug' => $plan->slug,
                'tier' => $plan->tier,
                'price' => $price,
                'original_price' => $plan->original_price,
                'discount_percent' => $discountPct,
                'validity_days' => $plan->validity_days,
                'job_posts_count' => $plan->job_posts_count,
                'candidate_unlocks' => $plan->candidate_unlocks,
                'whatsapp_alerts_count' => $plan->whatsapp_alerts_count,
                'top_featured_days' => $plan->top_featured_days,
                'unlimited_applications' => $plan->unlimited_applications,
                'is_popular' => $plan->is_popular,
                'features' => is_array($plan->features_json) ? $plan->features_json : (json_decode($plan->features_json, true) ?: []),
            ];
        });

        $cities = [
            'Delhi-NCR',
            'Bengaluru',
            'Mumbai',
            'Hyderabad',
            'Pune',
            'Chennai',
            'Kolkata',
            'Tier 2 Cities (Lucknow, Jaipur, Indore)'
        ];

        return response()->json([
            'success' => true,
            'selected_city' => $city,
            'cities' => $cities,
            'plans' => $processedPlans,
        ]);
    }

    /**
     * Calculate order total with GST & discounts
     */
    public function calculate(Request $request)
    {
        $request->validate([
            'plan_id' => 'required|exists:pricing_plans,id',
            'city' => 'nullable|string',
            'quantity' => 'nullable|integer|min:1',
        ]);

        $plan = PricingPlan::findOrFail($request->input('plan_id'));
        $city = $request->input('city', 'Delhi-NCR');
        $quantity = $request->input('quantity', 1);

        $locPrice = LocationPricing::where('pricing_plan_id', $plan->id)
            ->where('city_name', $city)
            ->first();

        $unitPrice = $locPrice ? $locPrice->final_price : $plan->price;
        $subtotal = $unitPrice * $quantity;
        
        // Multi-quantity volume discount
        $volumeDiscount = ($quantity >= 3) ? round($subtotal * 0.10) : 0;
        $taxableAmount = $subtotal - $volumeDiscount;
        $gstAmount = round($taxableAmount * 0.18);
        $totalAmount = $taxableAmount + $gstAmount;

        return response()->json([
            'success' => true,
            'plan' => $plan,
            'unit_price' => $unitPrice,
            'quantity' => $quantity,
            'subtotal' => $subtotal,
            'discount' => $volumeDiscount,
            'taxable_amount' => $taxableAmount,
            'gst_rate' => '18%',
            'gst_amount' => $gstAmount,
            'total_amount' => $totalAmount,
        ]);
    }
}
