import { Injectable } from '@angular/core';
import {Personality} from "../models/personality-data";

@Injectable({
  providedIn: 'root'
})
export class DreamAnalyseApiService {
  private apiKey: string = '...';

  constructor() {}

  async getDreamInterpretation(dreamDescription: string, personalities: Personality[]): Promise<string> {

    try {
      const personalitiesText = personalities.length > 0 ? `und berücksichtige dabei die Personen, die im Traum vorkommen: ${personalities.map(p => `${p.name} (Rolle: ${p.role}, Aussehen: ${p.appearance})`).join(', ')}` : '';
      const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=' + this.apiKey, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: `Interpretiere diesen Traum, aber ohne Markdown-Zeichen und ohne Förmlichkeiten (Wiederholung des Promps etc.) und maximal 200 Wörter lang ${personalitiesText} und stelle am Ende zwei Fragen, die sich die Person dazu stellen kann: ${dreamDescription} Bitte den Text in der Ursprungssrache des folgenden Traums.` }]
          }]
        })
      });

      if (!response.ok) {
        if (response.status === 503) {
          console.error('Fehler 503: Das Modell ist überlastet. Bitte versuche es später erneut.');
          return 'Das Modell ist derzeit überlastet. Bitte versuche es später erneut.';
        }
        console.error('Fehler beim Abrufen der Deutung:', response.status);
        return 'Ein Fehler ist aufgetreten. Bitte versuche es später erneut.';
      }

      const data = await response.json();

      if (data && data.candidates && Array.isArray(data.candidates) && data.candidates.length > 0) {
        const interpretation = data.candidates[0]?.content?.parts[0]?.text;
        if (interpretation) {
          return interpretation;
        }
      }
      return 'Keine Deutung verfügbar';
    } catch (error) {
      console.error('Fehler beim Abrufen der Deutung:', error);
      return 'Ein Fehler ist aufgetreten. Bitte versuche es später erneut.';
    }
  }
}
