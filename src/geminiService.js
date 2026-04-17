const API_KEY = import.meta.env.VITE_GEMINI_KEY;
const URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

export const fetchAIReview = async (userCode) => {
  const response = await fetch(URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [{
        parts: [{
          text: `Você é um especialista em React. Analise o código abaixo e forneça um Code Review técnico. 
                Identifique erros de hooks, problemas de performance e sugira melhorias de Clean Code.
                Sempre retorne uma seção com o código refatorado.
                
                Código para análise:
                ${userCode}`
        }]
      }]
    })
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err?.error?.message || `HTTP ${response.status}`);
  }

  const data = await response.json();

  // O Gemini retorna o texto dentro dessa estrutura de objetos
  return data.candidates[0].content.parts[0].text;
};