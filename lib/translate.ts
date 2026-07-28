// lib/translate.ts
import { Language } from '@/types/translation';

// Cache en mémoire côté serveur (simple Map)
const serverCache = new Map<string, string>();

export async function translateText(
  text: string,
  targetLang: Language,
  sourceLang: string = 'fr'
): Promise<string> {
  // Si la langue cible est la langue source, retourner le texte original
  if (targetLang === sourceLang) return text;

  // Vérifier le cache côté serveur
  const cacheKey = `${text}_${targetLang}`;
  if (serverCache.has(cacheKey)) {
    return serverCache.get(cacheKey)!;
  }

  try {
    // Utiliser l'API MyMemory (gratuite, sans clé)
    const response = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=fr|${targetLang}`
    );

    if (!response.ok) {
      throw new Error('MyMemory API error');
    }

    const data = await response.json();
    const translated = data.responseData.translatedText || text;

    // Mettre en cache
    serverCache.set(cacheKey, translated);

    return translated;
  } catch (error) {
    console.error('Translation error:', error);
    return text; // fallback
  }
}

// Fonction pour traduire plusieurs textes en une seule requête (batch)
export async function translateBatch(
  texts: string[],
  targetLang: Language,
  sourceLang: string = 'fr'
): Promise<string[]> {
  if (targetLang === sourceLang) return texts;

  // Vérifier le cache pour chaque texte
  const results: string[] = [];
  const toTranslate: string[] = [];
  const indices: number[] = [];

  texts.forEach((text, index) => {
    const cacheKey = `${text}_${targetLang}`;
    if (serverCache.has(cacheKey)) {
      results[index] = serverCache.get(cacheKey)!;
    } else {
      toTranslate.push(text);
      indices.push(index);
    }
  });

  if (toTranslate.length === 0) return results;

  // MyMemory supporte plusieurs textes en les concatenant avec '|' (mais c'est limité)
  // Pour une meilleure solution, on traduit chaque texte individuellement
  // On pourrait utiliser une autre API comme Google Translate pour le batch
  const translations = await Promise.all(
    toTranslate.map((text) => translateText(text, targetLang, sourceLang))
  );

  // Remplir les résultats
  indices.forEach((index, i) => {
    results[index] = translations[i];
  });

  return results;
}