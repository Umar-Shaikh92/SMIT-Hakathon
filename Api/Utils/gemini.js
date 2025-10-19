import fetch from "node-fetch";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) console.warn("⚠️ GEMINI_API_KEY not set");

const DEFAULT_MODEL = process.env.GEMINI_MODEL || "gemini-1.5-pro-latest";
const BASE_URL = `https://generativelanguage.googleapis.com/v1beta/models/${DEFAULT_MODEL}`;

// 🧠 Build the prompt text
function buildPrompt(reportMeta, fileUrl, rawText, vitals) {
  const dataToSend = fileUrl ? `File URL: ${fileUrl}` : `Report Text:\n${rawText || ""}`;
  const vitalsText = vitals ? `Patient Vitals:\n${JSON.stringify(vitals, null, 2)}` : "";

  return `
You are a careful medical-report explainer for patients. Analyze the given medical report and vitals and return ONLY a JSON object (no extra text) with keys:
{
  "english": "<patient-friendly summary in plain English, 2-4 sentences>",
  "urdu": "<same explanation in Roman Urdu, 2-4 sentences>",
  "questions": ["3-5 short questions the patient should ask their doctor"],
  "tips": ["3-5 diet / lifestyle suggestions (concise)"]
}

Important:
- If you see numeric abnormal values, highlight them in the summary.
- Keep the Urdu in Roman Urdu script (not Arabic script).
- Return valid JSON only.

Report Info:
${reportMeta ? `Report Type: ${reportMeta.reportType}\nReport Date: ${reportMeta.reportDate}\n` : ""}
${dataToSend}

${vitalsText}
`;
}

// 🧩 Try multiple request payload shapes (for API compatibility)
// async function sendToGemini(promptText) {
//   const bodies = [
//     {
//       name: "prompt_text_body",
//       url: `${BASE_URL}:generateText?key=${GEMINI_API_KEY}`,
//       body: { prompt: { text: promptText }, temperature: 0.2, maxOutputTokens: 800 },
//     },
//     {
//       name: "input_text_body",
//       url: `${BASE_URL}:generateContent?key=${GEMINI_API_KEY}`,
//       body: { input: { text: promptText }, temperature: 0.2, candidateCount: 1 },
//     },
//     {
//       name: "messages_body",
//       url: `${BASE_URL}:generateContent?key=${GEMINI_API_KEY}`,
//       body: {
//         messages: [
//           {
//             author: "user",
//             content: [{ type: "text", text: promptText }],
//           },
//         ],
//         temperature: 0.2,
//         candidateCount: 1,
//       },
//     },
//     {
//       name: "input_string_body",
//       url: `${BASE_URL}:generateContent?key=${GEMINI_API_KEY}`,
//       body: { input: promptText },
//     },
//   ];

//   let lastErr = null;
//   for (const candidate of bodies) {
//     try {
//       const res = await fetch(candidate.url, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(candidate.body),
//       });

//       const text = await res.text();
//       if (!res.ok) {
//         lastErr = { status: res.status, text, candidate: candidate.name, url: candidate.url };
//         continue;
//       }

//       let json;
//       try {
//         json = JSON.parse(text);
//       } catch {
//         return { ok: true, raw: text, candidate: candidate.name, json: null };
//       }

//       return { ok: true, json, candidate: candidate.name };
//     } catch (err) {
//       lastErr = { error: err.message, candidate: candidate.name };
//       continue;
//     }
//   }

//   throw new Error(`All Gemini payload attempts failed. Last error: ${JSON.stringify(lastErr)}`);
// }

async function sendToGemini(promptText) {
  const url = `${BASE_URL}:generateContent?key=${GEMINI_API_KEY}`;

  const body = {
    contents: [
      {
        role: "user",
        parts: [{ text: promptText }],
      },
    ],
  };

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Gemini API error: ${res.status} ${text}`);
  }

  let json;
  try {
    json = JSON.parse(text);
  } catch {
    return { ok: true, raw: text, json: null };
  }

  return { ok: true, json };
}

// 🧾 Extract output text from the Gemini response
function extractOutputText(responseJson) {
  if (!responseJson) return "";

  if (responseJson.candidates && Array.isArray(responseJson.candidates) && responseJson.candidates[0]?.output) {
    return responseJson.candidates[0].output;
  }

  if (responseJson.output && Array.isArray(responseJson.output)) {
    let joined = "";
    for (const out of responseJson.output) {
      if (out.content && Array.isArray(out.content)) {
        for (const c of out.content) {
          if (c.text) joined += c.text;
        }
      } else if (typeof out === "string") {
        joined += out;
      }
    }
    if (joined) return joined;
  }

  if (responseJson.candidates && responseJson.candidates[0]?.content) {
    const cont = responseJson.candidates[0].content;
    if (Array.isArray(cont)) {
      return cont.map(c => c.text || "").join("");
    }
  }

  if (responseJson.messages && Array.isArray(responseJson.messages)) {
    return responseJson.messages.map(m => {
      if (m.content && Array.isArray(m.content)) return m.content.map(c => c.text || "").join("");
      return "";
    }).join("\n");
  }

  return JSON.stringify(responseJson);
}

// 🚀 Main export
export async function analyzeHealthReport({ fileUrl, rawText, vitals, reportMeta }) {
  const prompt = buildPrompt(reportMeta, fileUrl, rawText, vitals);
  const result = await sendToGemini(prompt);

  if (!result.ok) {
    throw new Error("Gemini call failed: " + JSON.stringify(result));
  }

  const responseJson = result.json || null;
  const rawOutput = extractOutputText(responseJson);


let parsed = null;
if (rawOutput) {
  const cleaned = rawOutput
    .replace(/```json/i, "")
    .replace(/```/g, "")
    .trim();

  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    const jsonStr = cleaned.slice(firstBrace, lastBrace + 1);
    try {
      parsed = JSON.parse(jsonStr);
    } catch (err) {
      console.warn("⚠️ Gemini JSON parse failed:", err.message);
      parsed = null;
    }
  }
}

  if (parsed && (parsed.english || parsed.urdu || parsed.questions || parsed.tips)) {
    return {
      english: parsed.english || "",
      urdu: parsed.urdu || "",
      questions: Array.isArray(parsed.questions) ? parsed.questions : [],
      tips: Array.isArray(parsed.tips) ? parsed.tips : [],
      rawOutput,
      rawResponse: responseJson,
      candidatePayload: result.candidate,
    };
  }

  return {
    english: rawOutput || (responseJson ? JSON.stringify(responseJson) : ""),
    urdu: "",
    questions: [],
    tips: [],
    rawOutput,
    rawResponse: responseJson,
    candidatePayload: result.candidate,
  };
}

export default { analyzeHealthReport };
