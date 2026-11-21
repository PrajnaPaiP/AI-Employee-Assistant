# AI Employee Assistant

An AI-powered employee assistant built with React, TypeScript, Spring Boot, MySQL, and Ollama. The application allows users to interact with an AI assistant, receive work-related responses, and manage their chat history.

## Features

- AI-powered conversations using the Ollama LLM.
- Employee-related questions and assistance.
- Project update summaries and professional email drafting.
- Chat history saved in MySQL.
- Retrieve previous conversations.
- Delete individual conversations.
- Clear all chat history.
- Input validation and exception handling.
- Frontend loading indicators and error messages.
- Backend reconnection and error recovery.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite, Material UI |
| Backend | Java, Spring Boot |
| AI Integration | Spring AI, Ollama |
| AI Model | Llama 3.2 (3B) |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| Build Tool | Gradle |
| API Communication | REST APIs |

## Architecture

```text
React Frontend
      |
      | REST API Requests
      v
Spring Boot Backend
      |
      +------ Chat Service
      |           |
      |           v
      |       Ollama LLM
      |           |
      |           v
      |       AI Response
      |
      +------ Chat Repository
                  |
                  v
                MySQL
```

The React frontend communicates with the Spring Boot backend through REST APIs. The backend sends user prompts to Ollama and receives AI-generated responses. Conversations are stored in MySQL and can be retrieved later.

## API Endpoints

Base URL: `http://localhost:8080`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend health |
| POST | `/api/ai/chat` | Send a message to the AI assistant |
| GET | `/api/ai/history` | Retrieve chat history |
| DELETE | `/api/ai/history/{id}` | Delete an individual conversation |
| DELETE | `/api/ai/history` | Clear all chat history |

## Prerequisites

Install the following before running the application:

- Java 25
- Gradle (the project includes a Gradle wrapper)
- Node.js and npm
- MySQL
- Ollama

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/PrajnaPaiP/AI-Employee-Assistant.git
cd AI-Employee-Assistant
```

### 2. Set up the database

Create a MySQL database for the application.

```sql
CREATE DATABASE your_database_name;
```

Configure your database URL, username, and password in the backend `application.properties` file.

### 3. Set up Ollama

Install Ollama and download the model:

```bash
ollama pull llama3.2:3b
```

Start Ollama and ensure its local API is available at:

```text
http://localhost:11434
```

### 4. Configure the backend

In `src/main/resources/application.properties`, configure the Ollama connection:

```properties
spring.ai.ollama.base-url=http://localhost:11434
spring.ai.ollama.chat.options.model=llama3.2:3b
```

Also configure your MySQL datasource properties.

### 5. Run the backend

Open a terminal in the backend project directory:

```bash
.\gradlew.bat bootRun
```

The backend runs at:

```text
http://localhost:8080
```

### 6. Run the frontend

Open another terminal in the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

Open the local Vite URL displayed in the terminal, usually:

```text
http://localhost:5173
```

## Error Handling

The application handles:

- Backend connection failures.
- Invalid or empty messages.
- AI service connection errors.
- Database-related errors.

The frontend displays appropriate error messages and can reconnect when the backend becomes available again.

## Future Enhancements

- Employee-specific AI assistance.
- Authentication and role-based access.
- More advanced prompt management.
- Additional AI-powered workplace features.
- Deployment to a cloud platform.

## Author

**Prajna Pai**

GitHub: [PrajnaPaiP](https://github.com/PrajnaPaiP)

---

*This project was developed as a full-stack AI integration project to explore Spring Boot, React, REST APIs, database persistence, and Large Language Model integration using Ollama.*