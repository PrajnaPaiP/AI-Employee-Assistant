# AI Employee Assistant

An AI-powered employee assistant built using React, TypeScript, Spring Boot, MySQL, and Ollama. The application allows users to interact with an AI assistant, receive work-related responses, and manage their conversation history.

## Features

- AI-powered conversations using Ollama LLM.
- Employee-related questions and assistance.
- Project update summaries and professional email drafting.
- Persistent chat history stored in MySQL.
- Retrieve previous conversations.
- Create and manage separate conversations.
- Delete individual conversations.
- Clear all chat history.
- Input validation and exception handling.
- Frontend loading indicators and error messages.
- Backend connection error handling.
- Responsive chat interface with a collapsible sidebar.
- Light-themed user interface with a profile section.
- Dockerized frontend and backend.
- Multi-container application management using Docker Compose.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite, Material UI |
| Backend | Java 25, Spring Boot |
| AI Integration | Spring AI, Ollama |
| AI Model | Llama 3.2 (3B) |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| Build Tool | Gradle |
| API Communication | REST APIs |
| Containerization | Docker, Docker Compose |
| Frontend Web Server | Nginx |

## Application Architecture

```text
React Frontend (Docker + Nginx)
          |
          | REST API Requests
          v
Spring Boot Backend (Docker)
          |
          +------ Chat Service
          |           |
          |           v
          |       Spring AI
          |           |
          |           v
          |       Ollama (Host)
          |           |
          |           v
          |       AI Response
          |
          +------ Chat Repository
                      |
                      v
                 MySQL (Host)
```

The React frontend communicates with the Spring Boot backend through REST APIs. The backend uses Spring AI to communicate with the locally running Ollama model and retrieve AI-generated responses. Chat messages and responses are stored in MySQL for later retrieval.

Docker Compose manages the frontend and backend containers. MySQL and Ollama run separately on the host machine.

## API Endpoints

Base URL: `http://localhost:8080`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend health |
| POST | `/api/ai/chat` | Send a message to the AI assistant |
| GET | `/api/ai/history` | Retrieve chat history |
| DELETE | `/api/ai/history` | Clear all chat history |
| GET | `/api/ai/conversations/{conversationId}` | Retrieve a conversation |
| DELETE | `/api/ai/conversations/{conversationId}` | Delete an individual conversation |

## Prerequisites

Install the following before running the application:

- Java 25
- Node.js and npm
- MySQL
- Ollama
- Docker Desktop
- Git

The project includes a Gradle wrapper, so a separate Gradle installation is not required.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/PrajnaPaiP/AI-Employee-Assistant.git

cd AI-Employee-Assistant
```

### 2. Set Up the Database

Create the MySQL database:

```sql
CREATE DATABASE ai_employee_assistant;
```

Configure the MySQL datasource in:

`src/main/resources/application.properties`

Example configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ai_employee_assistant
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

Replace the username and password placeholders with your local MySQL credentials. Do not commit actual credentials to GitHub.

### 3. Set Up Ollama

Install Ollama and download the model:

```bash
ollama pull llama3.2:3b
```

Ensure Ollama is running and its local API is available at:

`http://localhost:11434`

## Running with Docker Compose (Recommended)

Docker Compose builds and runs the frontend and backend together.

### 1. Start MySQL and Ollama

Before starting the containers:

- Start MySQL through XAMPP or your MySQL installation.
- Ensure the `ai_employee_assistant` database exists.
- Start Ollama.
- Ensure the `llama3.2:3b` model is available.

### 2. Build and Start the Application

From the project root directory, run:

```bash
docker compose up -d --build
```

This command builds the frontend and backend Docker images and starts both containers in the background.

### 3. Verify Running Containers

```bash
docker compose ps
```

### 4. Access the Application

| Component | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:8080 |
| Ollama API | http://localhost:11434 |

### 5. View Application Logs

View logs for all services:

```bash
docker compose logs -f
```

View backend logs:

```bash
docker compose logs backend
```

View frontend logs:

```bash
docker compose logs frontend
```

### 6. Stop the Application

```bash
docker compose down
```

This stops and removes the application containers and Compose network. It does not delete your MySQL database or Ollama model.

### Docker Configuration

The project includes:

- `Dockerfile` — builds the Spring Boot backend image.
- `frontend/Dockerfile` — builds the React frontend and serves it using Nginx.
- `.dockerignore` — excludes unnecessary files from the backend build context.
- `frontend/.dockerignore` — excludes unnecessary frontend files.
- `docker-compose.yml` — manages both application services.

**Note:** The current Docker Compose configuration connects to MySQL and Ollama running on the host machine using `host.docker.internal`. They are not Docker containers in this setup.

If your local MySQL credentials differ from the values in `docker-compose.yml`, update the corresponding environment variables before starting the application.

## Running Without Docker

You can also run the frontend and backend independently.

### 1. Run the Backend

Open a terminal in the project root directory.

On Windows:

```cmd
gradlew.bat bootRun
```

On Linux or macOS:

```bash
./gradlew bootRun
```

The backend runs at:

`http://localhost:8080`

### 2. Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local Vite URL displayed in the terminal, usually:

`http://localhost:5173`

## Error Handling

The application includes handling for:

- Backend connection failures.
- Invalid or empty messages.
- AI service connection errors.
- Database-related errors.

The frontend displays appropriate error messages when services are unavailable.

## Screenshots

### Main Dashboard

![Main Dashboard](screenshots/main-dashboard.png)

### Chat History

![Chat History](screenshots/chat-history.png)

### Collapsed Sidebar

![Collapsed Sidebar](screenshots/collapsed-sidebar.png)

## Future Enhancements

- User authentication and role-based access.
- Employee-specific AI assistance.
- Improved conversational context management.
- Additional AI-powered workplace features.
- Cloud deployment.

## Author

**Prajna Pai**

GitHub: https://github.com/PrajnaPaiP

---

This project was developed as a full-stack AI integration project to explore Spring Boot, React, REST APIs, database persistence, Docker containerization, and Large Language Model integration using Ollama.