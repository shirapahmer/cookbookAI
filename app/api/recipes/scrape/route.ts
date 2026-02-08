import { NextResponse } from "next/server";
import { scrapeRecipe } from "@/lib/recipe-scraper";

export async function POST(request: Request) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json(
        { error: "URL is required" },
        { status: 400 }
      );
    }

    const recipe = await scrapeRecipe(url);

    if (!recipe) {
      return NextResponse.json(
        { error: "Could not scrape recipe from URL" },
        { status: 400 }
      );
    }

    return NextResponse.json({ ...recipe, sourceUrl: url });
  } catch (error) {
    console.error("Error scraping recipe:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

