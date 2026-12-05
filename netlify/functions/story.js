const { GoogleGenAI, Type } = require("@google/genai");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ error: "Method Not Allowed" }) };
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "חסר מפתח GEMINI_API_KEY בהגדרות השרת" })
      };
    }

    const body = JSON.parse(event.body || "{}");
    const {
      childName = "",
      hero = "נסיכה אמיצה",
      world = "יער קסום",
      totalChapters = 3,
      currentChapter = 1,
      storyHistory = [],
      selectedChoice = ""
    } = body;

    const isFinalChapter = Number(currentChapter) >= Number(totalChapters);
    const ai = new GoogleGenAI({ apiKey });

    const systemInstruction = `
אתה מספר סיפורים יצירתי, חם ומרתק לילדים צעירים (בגילאי 4 עד 7).
כללי ברזל לכתיבה:
1. כתוב בעברית עשירה, קולחת, חיובית ומובנת לילדים צעירים.
2. התוכן חייב להיות בטוח לחלוטין: ללא אלימות, ללא מפלצות מפחידות, ללא סכנות אמיתיות או תכנים עצובים.
3. כל פרק יהיה באורך של 3 עד 5 משפטים קצרים ומלאי דמיון.
4. שמור על רצף עלילתי הגיוני בהתבסס על הפרקים הקודמים והבחירה האחרונה של הילד/ה.
5. אם זהו הפרק האחרון (פרק ${totalChapters} מתוך ${totalChapters}), סגור את העלילה בסוף שמח, מחבק ומרגש, והחזר מערך בחירות ריק ([]).
6. אם זה לא הפרק האחרון, הצע בדיוק 2 אפשרויות המשך מסקרנות, קצרות וברורות.
7. עבור השדה sceneMood, בחר מילה אחת מתוך הרשימה הבאה שמתאימה לאווירת הפרק: magic, nature, ocean, space, celebration.
`.trim();

    let userPrompt = `פרטי הסיפור:
- גיבור/ת הסיפור: ${hero}
- שם הילד/ה המשולב בסיפור (אם צוין): ${childName || "ללא שם ספציפי"}
- עולם ההרפתקה: ${world}
- פרק נוכחי: ${currentChapter} מתוך ${totalChapters}
`;

    if (storyHistory.length > 0) {
      userPrompt += `\nתקציר הפרקים הקודמים:\n${storyHistory.join("\n")}\n`;
    }

    if (selectedChoice) {
      userPrompt += `\nהבחירה של הילד/ה להמשך העלילה: "${selectedChoice}"\n`;
    } else {
      userPrompt += `\nכתוב את פרק הפתיחה של הסיפור!\n`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.8,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            chapterTitle: { type: Type.STRING },
            storyText: { type: Type.STRING },
            sceneMood: { type: Type.STRING },
            choices: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["chapterTitle", "storyText", "sceneMood", "choices"]
        }
      }
    });

    const data = JSON.parse(response.text);

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    };
  } catch (error) {
    console.error("Story generation error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "אירעה שגיאה ביצירת הפרק. נסו שוב." })
    };
  }
};