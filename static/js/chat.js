document.addEventListener('DOMContentLoaded', function() {
  const chatbox = document.getElementById('chatbox');
  const messageInput = document.getElementById('message');
  const sendBtn = document.getElementById('sendBtn');
  const subjectSelect = document.getElementById('subject');
  const themeToggle = document.getElementById('themeToggle');

  // ---------- Add message ----------
  function addMessage(who, text) {
    const d = document.createElement('div');
    d.className = 'msg ' + who;
    d.innerText = text;
    chatbox.appendChild(d);
    chatbox.scrollTop = chatbox.scrollHeight;
  }

  // ---------- Send message ----------
  async function sendMessage() {
    const msg = messageInput.value.trim();
    if (!msg) return;

    addMessage("user", msg);
    messageInput.value = "";

    const subject = subjectSelect ? subjectSelect.value : "introduction_to_database";

    // ✅ Backend URL (auto works locally & after deploy)
    const backendURL = window.location.origin + "/ask";

    try {
      const res = await fetch(backendURL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, message: msg }),
      });

      if (!res.ok) throw new Error("HTTP " + res.status);
      const js = await res.json();
      if (js.reply) addMessage("bot", js.reply);

    } catch (err) {
      addMessage("bot", "⚠️ Error contacting server.");
      console.error("Fetch error →", err);
    }
  }

  // ---------- Event listeners ----------
  if (sendBtn) {
    sendBtn.addEventListener('click', sendMessage);
  }

  if (messageInput) {
    messageInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') sendMessage();
    });
  }

  // ---------- Theme toggle ----------
  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      document.body.classList.toggle('dark');
      themeToggle.innerText = document.body.classList.contains('dark')
        ? '☀️ Light Mode'
        : '🌙 Dark Mode';
    });
  }
});
