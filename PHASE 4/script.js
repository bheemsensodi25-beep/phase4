const chatWindow = document.getElementById("chatWindow");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const tabButtons = document.querySelectorAll(".tab-btn");

const API_KEY = "AQ.Ab8RN6KOCS6ErnmeBlK0o4x1UdJ-gfiHbAkmOUyWf_zN3N-1ow";
const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

let currentFeature = "ask";

const featureConfig = {
  ask: {
    prompt: (text) => `Answer this question clearly: ${text}`, welcome: "Ask me!"
  },
  summary: {
    prompt: (text) => `Summarize this text in simple words: ${text}`, welcome: "summarize!."
  },
  ideas: {
    prompt: (text) => `Give 4 creative ideas about: ${text}`, welcome: "Share idea!"
  },
  definition: {
    prompt: (text) => `Define and explain: ${text}`, welcome: "Get definition!."
  }
};



tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");

    currentFeature = btn.dataset.feature;

    chatWindow.innerHTML = `
            <div class="message ai-message">
                ${featureConfig[currentFeature].welcome}
            </div>
        `;
    userInput.value = "";
    userInput.focus();
  });
});





async function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  chatWindow.innerHTML += `<div class="message user-message">${text}</div>`;
  userInput.value = "";

  chatWindow.innerHTML += `
        <div class="message ai-message" id="loading">
            Thinking...
        </div>
    `;
  chatWindow.scrollTop = chatWindow.scrollHeight;

  try {
    const response = await fetch(`${API_URL}?key=${API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          { parts: [{ text: featureConfig[currentFeature].prompt(text) }] }
        ]
      })
    });




    const data = await response.json();

    const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response found.";

    const loadingElement = document.getElementById("loading");
    if (loadingElement) loadingElement.remove();

    chatWindow.innerHTML += `<div class="message ai-message">${answer}</div>`;

  } catch (error) {
    const loadingElement = document.getElementById("loading");
    if (loadingElement) loadingElement.remove();

    chatWindow.innerHTML += `
            <div class="message ai-message" style="color: red;">
                Error getting response. Please try again.
            </div>
        `;
  }

  chatWindow.scrollTop = chatWindow.scrollHeight;
}





sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});




chatWindow.innerHTML = 