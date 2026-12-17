
# 🤖 JagguGPT – AI Chat Application

JagguGPT is an AI-powered chatbot application built using Java, Spring Boot, WebSocket, and Google Gemini API. It provides an interactive chat experience through a modern frontend built with HTML, CSS, and JavaScript.

## 🚀 Features

- AI-powered conversations using Google Gemini API
- Real-time communication using WebSocket
- Modern glassmorphism UI
- Markdown response rendering
- Syntax highlighting for code blocks
- Copy code functionality
- Typing animation
- Responsive frontend design

## 🛠️ Tech Stack

### Backend
- Java
- Spring Boot
- Spring WebSocket
- RestTemplate
- Google Gemini API

### Frontend
- HTML5
- CSS3
- JavaScript

## 📁 Project Structure

```text
JagguGPT/
│
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── ...
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .gitignore
└── README.md
```

## ⚙️ Setup and Installation

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/JagguGPT.git
cd JagguGPT
```

### 2. Configure Gemini API Key

Get your API key from Google AI Studio:

https://aistudio.google.com/

Set the environment variable:

**Windows PowerShell:**
```powershell
$env:GEMINI_API_KEY="YOUR_API_KEY"
```

Make sure your `application.properties` contains:

```properties
gemini.api.key=${GEMINI_API_KEY}
```

Never expose your API key in frontend JavaScript or commit it to GitHub.

### 3. Run the Backend

Open the backend folder:

```bash
cd backend
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

Backend runs on:

```text
http://localhost:8080
```

### 4. Run the Frontend

Open the frontend folder in VS Code.

Run `index.html` using Live Server.

Make sure the WebSocket URL in `script.js` matches the endpoint configured in the Spring Boot backend.

Example:

```javascript
const WS_URL = "ws://localhost:8080/chat";
```

Replace `YOUR_ENDPOINT` with your actual WebSocket endpoint.

## 🔐 Security

- Gemini API key is stored on the backend.
- API credentials should never be committed to GitHub.
- Use environment variables for sensitive configuration.


## 🔮 Future Improvements

- Chat history and conversation management
- User authentication
- Multiple AI models
- Streaming AI responses
- Deployment with a production backend

## 👨‍💻 Author

**Jagannath DAS**

GitHub: https://github.com/Deviljaga

---

⭐ If you find this project useful, consider giving it a star!
