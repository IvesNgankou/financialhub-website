// app/api/translate/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { translateText, translateBatch } from '@/lib/translate';
import { Language } from '@/types/translation';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, texts, targetLang, sourceLang = 'fr' } = body;

    // Vérifier les paramètres
    if (!targetLang) {
      return NextResponse.json(
        { error: 'Missing targetLang' },
        { status: 400 }
      );
    }

    // Traduction unique
    if (text !== undefined) {
      const translated = await translateText(text, targetLang as Language, sourceLang);
      return NextResponse.json({ translated });
    }

    // Traduction par lots
    if (texts && Array.isArray(texts)) {
      const translated = await translateBatch(texts, targetLang as Language, sourceLang);
      return NextResponse.json({ translated });
    }

    return NextResponse.json(
      { error: 'Missing text or texts parameter' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Translation API error:', error);
    return NextResponse.json(
      { error: 'Translation failed' },
      { status: 500 }
    );
  }
}