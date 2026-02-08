"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

interface Category {
  id: string;
  name: string;
}

interface RecipeCategory {
  category: Category;
}

interface Recipe {
  id: string;
  title: string;
  ingredients: string;
  instructions: string;
  sourceUrl: string | null;
  notes: string | null;
  categories: RecipeCategory[];
  createdAt: string;
}

export default function RecipeDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecipe();
  }, [params.id]);

  const fetchRecipe = async () => {
    try {
      const response = await fetch(`/api/recipes/${params.id}`);
      if (!response.ok) {
        router.push("/recipes");
        return;
      }
      const data = await response.json();
      setRecipe(data);
    } catch (error) {
      console.error("Error fetching recipe:", error);
      router.push("/recipes");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!recipe) {
    return null;
  }

  const ingredients = JSON.parse(recipe.ingredients);
  const instructions = JSON.parse(recipe.instructions);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6">
        <Link
          href="/recipes"
          className="text-orange-500 hover:text-orange-600 font-semibold"
        >
          ← Back to Recipes
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {recipe.title}
            </h1>
            <div className="flex flex-wrap gap-2 mb-4">
              {recipe.categories.map((rc) => (
                <span
                  key={rc.category.id}
                  className="px-3 py-1 bg-orange-100 text-orange-700 text-sm rounded-full font-medium"
                >
                  {rc.category.name}
                </span>
              ))}
            </div>
          </div>
          <Link
            href={`/recipes/${recipe.id}/edit`}
            className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            Edit
          </Link>
        </div>

        {recipe.sourceUrl && (
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-gray-600 mb-2">Original Recipe:</p>
            <a
              href={recipe.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 font-semibold"
            >
              {recipe.sourceUrl} →
            </a>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Ingredients
            </h2>
            <ul className="space-y-2">
              {ingredients.map((ingredient: string, index: number) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-gray-700"
                >
                  <span className="text-orange-500 mt-1">•</span>
                  <span>{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Instructions
            </h2>
            <ol className="space-y-4">
              {instructions.map((instruction: string, index: number) => (
                <li key={index} className="flex gap-3">
                  <span className="flex-shrink-0 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">
                    {index + 1}
                  </span>
                  <span className="text-gray-700 pt-1">{instruction}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {recipe.notes && (
          <div className="mt-8 p-6 bg-amber-50 rounded-lg border border-amber-200">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Notes</h2>
            <p className="text-gray-700 whitespace-pre-wrap">{recipe.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
}

