import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Yahan hum user ke parameters ko extract kar rahe hain (Jaisa aapke screenshot mein tha)
    const heightInches = parseInt(body.height) || 68;
    const waistNum = parseInt(body.waist) || 32;
    const hipNum = parseInt(body.hip) || 38;

    // Default values set kar rahe hain
    let recommendedPattern = "Standard Straight-Cut Alpha";
    let fabricSuggestion = "14oz Raw Selvedge Heavy Denim";
    
    // User ke preferences ke hisab se logic tuning
    if (body.thighFit?.includes("Slim") || waistNum < 30) {
      recommendedPattern = "Tapered Cyber-Slim Beta";
      fabricSuggestion = "12oz Comfort Stretch Premium Denim";
    } else if (body.thighFit?.includes("Athletic") || waistNum > 36) {
      recommendedPattern = "Relaxed-Fit Expanse Gamma";
      fabricSuggestion = "15oz Vintage Rigid Heavy-Cotton";
    }

    // Yeh final data wapas jayega frontend ko
    return NextResponse.json({
      success: true,
      message: "Bespoke Fit Profile Synthesized Successfully",
      data: {
        patternId: `JK-${Math.floor(1000 + Math.random() * 9000)}`,
        fabricSuggestion: fabricSuggestion,
        recommendedPattern: recommendedPattern,
        adjustments: {
          waistEase: body.waistFit === "Snug" ? "-0.5 inches" : "+0.25 inches",
          thighRoom: body.thighFit?.includes("Slim") ? "Tailored Tight" : "Comfort-Plus Room",
          calculatedInseam: `${heightInches - 38} inches`,
          targetHip: `${hipNum}"`
        }
      }
    });

  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Invalid payload structure" },
      { status: 400 }
    );
  }
}