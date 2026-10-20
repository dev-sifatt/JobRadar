const key = "AQ.Ab8RN6L9u13jlympmJnqc-V4Fq7bV4GUmDS3OURHBCtRPhwrDg";
async function test() {
  const models = ['gemini-3.8-flash', 'gemini-3.5-flash', 'gemini-3-flash', 'gemini-2.5-flash-latest'];
  for (const m of models) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${key}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: 'Respond with OK' }] }] })
      });
      const data = await res.json();
      console.log(m, res.status, data?.candidates ? data.candidates[0].content.parts[0].text.trim() : JSON.stringify(data).slice(0, 150));
    } catch (e) {
      console.log(m, 'ERR', e.message);
    }
  }
}
test();
