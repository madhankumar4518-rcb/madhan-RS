function sendMessage() {
  const input = document.getElementById("userInput").value.trim();
  const chatBox = document.getElementById("chatBox");

  if (input === "") return;

  // Show user message
  const userMsg = document.createElement("p");
  userMsg.textContent = "👤 You: " + input;
  chatBox.appendChild(userMsg);

  // Different AI replies
  const replies = [
    "🤖 AI: That’s a nice sentence. Try to add more details.",
    "🤖 AI: Good job! You’re improving your English.",
    "🤖 AI: Great! Try using a new word next time.",
    "🤖 AI: Excellent! Your sentence looks clear.",
    "🤖 AI: Well said. Keep practicing daily!",
    "🤖 AI: Good! You can make it even better by adding emotion or feeling.",
    "🤖 AI: Nice work. How would you ask this as a question?",
    "🤖 AI: Impressive! Try to use longer sentences too."
  ];

  // Choose a random reply each time
  const randomIndex = Math.floor(Math.random() * replies.length);
  const aiReply = document.createElement("p");
  aiReply.textContent = replies[randomIndex];
  chatBox.appendChild(aiReply);

  document.getElementById("userInput").value = "";
}