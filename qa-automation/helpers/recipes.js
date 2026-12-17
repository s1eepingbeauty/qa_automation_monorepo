export function buildRecipePayload(title, servings) {
  return {
    title,
    servings,
    category: 'dinner',
    createdAt: new Date().toISOString(),
  };
}