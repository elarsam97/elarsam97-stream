(() => {
  const cfg = window.STREAM_CONFIG || {};

  const mainStream = document.getElementById("mainStream");
  const placeholder = document.getElementById("streamPlaceholder");
  const playerShell = document.getElementById("playerShell");
  const chatColumn = document.getElementById("chatColumn");
  const toggleChatBtn = document.getElementById("toggleChatBtn");
  const mobileChatBtn = document.getElementById("mobileChatBtn");
  const fullscreenBtn = document.getElementById("fullscreenBtn");

  if (cfg.mainStreamUrl) {
    mainStream.src = cfg.mainStreamUrl;
    placeholder.classList.add("hidden");
  }

  function setChatVisibility(show) {
    chatColumn.classList.toggle("chat-hidden", !show);
    document.body.classList.toggle("chat-collapsed", !show);

    const label = show ? "Ocultar chat" : "Mostrar chat";
    if (toggleChatBtn) toggleChatBtn.textContent = label;
    if (mobileChatBtn) mobileChatBtn.textContent = label;

    localStorage.setItem("elarsam_chat_visible", show ? "1" : "0");
  }

  function toggleChat() {
    const hidden = chatColumn.classList.contains("chat-hidden");
    setChatVisibility(hidden);
  }

  if (toggleChatBtn) toggleChatBtn.addEventListener("click", toggleChat);
  if (mobileChatBtn) mobileChatBtn.addEventListener("click", toggleChat);

  const savedChatState = localStorage.getItem("elarsam_chat_visible");
  if (window.matchMedia("(max-width: 980px)").matches && savedChatState === "0") {
    setChatVisibility(false);
  } else {
    setChatVisibility(true);
  }

  fullscreenBtn.addEventListener("click", async () => {
    try {
      if (!document.fullscreenElement) {
        await playerShell.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (_) {}
  });

  window.addEventListener("resize", () => {
    // En escritorio el chat vuelve a estar disponible aunque se haya ocultado en móvil.
    if (window.innerWidth > 980) {
      chatColumn.classList.remove("chat-hidden");
      document.body.classList.remove("chat-collapsed");
    }
  });
})();
