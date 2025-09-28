export const chatService = {
  async ask(prompt: string) {
    const res = await fetch("http://localhost:5000/api/ai/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    if (!res.ok) {
      throw new Error(`Chat API failed: ${res.status}`);
    }

    return await res.json();
  },
};
