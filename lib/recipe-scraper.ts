import axios from "axios";
import * as cheerio from "cheerio";

interface ScrapedRecipe {
  title: string;
  ingredients: string[];
  instructions: string[];
}

export async function scrapeRecipe(url: string): Promise<ScrapedRecipe | null> {
  try {
    const response = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });

    const $ = cheerio.load(response.data);

    // Try to find recipe title
    let title =
      $('h1[class*="recipe"]').first().text().trim() ||
      $('h1[class*="title"]').first().text().trim() ||
      $("h1").first().text().trim() ||
      "";

    // Try to find ingredients
    const ingredients: string[] = [];
    $('[class*="ingredient"], [itemprop="recipeIngredient"]').each((_, el) => {
      const text = $(el).text().trim();
      if (text) ingredients.push(text);
    });

    // If no ingredients found with those selectors, try common patterns
    if (ingredients.length === 0) {
      $("li, p").each((_, el) => {
        const text = $(el).text().trim().toLowerCase();
        if (
          text.includes("cup") ||
          text.includes("tbsp") ||
          text.includes("tsp") ||
          text.includes("oz") ||
          text.includes("lb") ||
          /^\d+/.test(text)
        ) {
          const fullText = $(el).text().trim();
          if (fullText && !ingredients.includes(fullText)) {
            ingredients.push(fullText);
          }
        }
      });
    }

    // Try to find instructions
    const instructions: string[] = [];
    $('[class*="instruction"], [class*="step"], [itemprop="recipeInstructions"]').each(
      (_, el) => {
        const text = $(el).text().trim();
        if (text && text.length > 10) {
          instructions.push(text);
        }
      }
    );

    // If no instructions found, try ordered lists
    if (instructions.length === 0) {
      $('ol li, [class*="direction"] li').each((_, el) => {
        const text = $(el).text().trim();
        if (text && text.length > 10) {
          instructions.push(text);
        }
      });
    }

    if (!title || ingredients.length === 0 || instructions.length === 0) {
      return null;
    }

    return {
      title: title,
      ingredients,
      instructions,
    };
  } catch (error) {
    console.error("Scraping error:", error);
    return null;
  }
}

