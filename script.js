const chatContainer = document.getElementById('chat-container');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

const OPENAI_API_KEY = 'YOUR_OPENAI_API_KEY';

async function sendMessage(message) {
  const userMsg = document.createElement('div');
  userMsg.className = "self-end bg-pink-100 p-2 my-1 rounded";
  userMsg.textContent = message;
  chatContainer.appendChild(userMsg);

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a friendly skincare advisor. Recommend personalized routines based on user input." },
        { role: "user", content: message }
      ],
      max_tokens: 400
    })
  });

  const data = await response.json();
  const aiMsg = document.createElement('div');
  aiMsg.className = "self-start bg-gray-100 p-2 my-1 rounded";
  aiMsg.textContent = data.choices[0].message.content;
  chatContainer.appendChild(aiMsg);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

sendBtn.addEventListener('click', () => {
  if(userInput.value.trim() !== "") {
    sendMessage(userInput.value.trim());
    userInput.value = "";
  }
});

userInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendBtn.click();
});