
/* =================================
   WEBSOCKET CONNECTION
================================= */

// IMPORTANT: Replace this with your actual endpoint
const WS_URL = "ws://localhost:8080/chat";

const socket = new WebSocket(WS_URL);

const messages = document.getElementById("messages");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

const connectionStatus =
    document.getElementById("connectionStatus");

let isGenerating = false;
let currentChat = [];


/* =================================
   CONNECTION EVENTS
================================= */

socket.onopen = () => {
    connectionStatus.textContent = "Connected";
    console.log("JagguGPT connected!");
};

socket.onerror = (error) => {
    connectionStatus.textContent = "Connection error";
    console.error("WebSocket error:", error);
};

socket.onclose = () => {
    connectionStatus.textContent = "Disconnected";
    console.log("WebSocket disconnected");
};


/* =================================
   RECEIVE GEMINI RESPONSE
================================= */

socket.onmessage = (event) => {

    removeTypingIndicator();

    let answer;

    try {

        const response = JSON.parse(event.data);

        answer = response.candidates?.[0]
            ?.content?.parts?.[0]?.text;

        if (!answer) {
            throw new Error("No response text found");
        }

    } catch (error) {

        // If backend sends plain text, use it directly.
        if (typeof event.data === "string" &&
            !event.data.trim().startsWith("{")) {

            answer = event.data;

        } else {

            console.error("Response parsing error:", error);
            answer = "Sorry, I could not read the AI response.";
        }
    }

    currentChat.push({
        role: "assistant",
        text: answer
    });

    typeMessage(answer);

};


/* =================================
   SEND MESSAGE
================================= */

chatForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const message = userInput.value.trim();

    if (!message || isGenerating) return;

    if (socket.readyState !== WebSocket.OPEN) {
        addMessage("Server is not connected. Please check your backend.",
                    "bot");
        return;
    }

    // Remove welcome screen
    const welcome = document.getElementById("welcomeScreen");

    if (welcome) welcome.remove();

    // Display user message
    addMessage(message, "user");

    currentChat.push({
        role: "user",
        text: message
    });

    // Show typing indicator
    showTypingIndicator();

    // Send to Spring Boot
    socket.send(message);

    userInput.value = "";
    userInput.style.height = "auto";

    isGenerating = true;
    sendBtn.disabled = true;

});


/* =================================
   ADD MESSAGE
================================= */

function addMessage(text, role) {

    const row = document.createElement("div");

    row.className = "message-row";

    const avatar = document.createElement("div");

    avatar.className =
        role === "user"
            ? "message-avatar user-avatar"
            : "message-avatar";

    avatar.textContent = role === "user" ? "J" : "✦";

    const content = document.createElement("div");
    content.className = "message-content";

    const name = document.createElement("div");
    name.className = "message-name";
    name.textContent =
        role === "user" ? "You" : "JagguGPT";

    const textDiv = document.createElement("div");

    textDiv.className =
        role === "user" ? "user-text" : "bot-text";

    textDiv.textContent = text;

    content.appendChild(name);
    content.appendChild(textDiv);

    row.appendChild(avatar);
    row.appendChild(content);

    messages.appendChild(row);

    scrollToBottom();

    return textDiv;
}


/* =================================
   TYPING ANIMATION
================================= */

function typeMessage(text) {

    const textDiv = addMessage("", "bot");

    let index = 0;

    const speed = 12;

    function type() {

        if (index < text.length) {

            // Add characters gradually
            textDiv.textContent += text.charAt(index);

            index++;

            scrollToBottom();

            setTimeout(type, speed);

        } else {

            // When typing completes, render Markdown
            renderMarkdown(textDiv, text);

            isGenerating = false;
            sendBtn.disabled = false;
            userInput.focus();

        }

    }

    type();

}


/* =================================
   MARKDOWN + CODE HIGHLIGHTING
================================= */

function renderMarkdown(element, text) {

    const html = marked.parse(text);

    // Sanitize generated HTML before displaying it
    element.innerHTML = DOMPurify.sanitize(html);

    // Highlight code blocks
    element.querySelectorAll("pre code").forEach((block) => {

        hljs.highlightElement(block);

        const pre = block.parentElement;

        const wrapper = document.createElement("div");
        wrapper.className = "code-wrapper";

        const header = document.createElement("div");
        header.className = "code-header";

        const language =
            [...block.classList]
                .find(cls => cls.startsWith("language-"))
                ?.replace("language-", "") || "Code";

        const languageName =
            document.createElement("span");

        languageName.textContent = language;

        const copyBtn = document.createElement("button");
        copyBtn.className = "copy-code";
        copyBtn.textContent = "Copy";

        copyBtn.addEventListener("click", async () => {

            try {
                await navigator.clipboard.writeText(block.textContent);
                copyBtn.textContent = "Copied!";
            } catch (error) {
                copyBtn.textContent = "Copy failed";
            }

            setTimeout(() => {
                copyBtn.textContent = "Copy";
            }, 1500);

        });

        header.appendChild(languageName);
        header.appendChild(copyBtn);

        pre.parentNode.insertBefore(wrapper, pre);

        wrapper.appendChild(header);
        wrapper.appendChild(pre);

    });

    scrollToBottom();

}


/* =================================
   TYPING INDICATOR
================================= */

function showTypingIndicator() {

    const row = document.createElement("div");

    row.className = "message-row";
    row.id = "typingIndicator";

    row.innerHTML = `
        <div class="message-avatar">✦</div>

        <div class="message-content">
            <div class="message-name">JagguGPT</div>

            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;

    messages.appendChild(row);

    scrollToBottom();

}


function removeTypingIndicator() {

    const indicator =
        document.getElementById("typingIndicator");

    if (indicator) {
        indicator.remove();
    }

}


/* =================================
   SCROLL
================================= */

function scrollToBottom() {

    messages.scrollTop = messages.scrollHeight;

}


/* =================================
   AUTO RESIZE INPUT
================================= */

userInput.addEventListener("input", () => {

    userInput.style.height = "auto";

    userInput.style.height =
        Math.min(userInput.scrollHeight, 150) + "px";

});


/* =================================
   ENTER TO SEND
================================= */

userInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter" && !event.shiftKey) {

        event.preventDefault();

        chatForm.requestSubmit();

    }

});


/* =================================
   SUGGESTION CARDS
================================= */

document.querySelectorAll(".suggestion-card").forEach(card => {

    card.addEventListener("click", () => {

        userInput.value = card.dataset.prompt;

        chatForm.requestSubmit();

    });

});


/* =================================
   NEW CHAT
================================= */

document.getElementById("newChat").addEventListener("click", () => {

    currentChat = [];

    messages.innerHTML = `
        <div class="welcome-screen" id="welcomeScreen">

            <div class="welcome-icon">
                <span>✦</span>
            </div>

            <h1>How can I help you?</h1>

            <p>Your ideas, questions and creativity start here.</p>

        </div>
    `;

    isGenerating = false;
    sendBtn.disabled = false;

});


/* =================================
   CLEAR CHAT
================================= */

document.getElementById("clearChat").addEventListener("click", () => {

    document.getElementById("newChat").click();

});


/* =================================
   MOBILE SIDEBAR
================================= */

const sidebar = document.getElementById("sidebar");

document.getElementById("menuBtn").addEventListener("click", () => {

    sidebar.classList.add("open");

});

document.getElementById("closeSidebar").addEventListener("click", () => {

    sidebar.classList.remove("open");

});
