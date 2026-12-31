
# FixRight

Development environment setup for the FixRight project.

## Technology Stack

- Node.js 22
- npm
- PostgreSQL 16
- Redis 7
- Docker Desktop
- Docker Compose

## Prerequisites

Install the following:

- Git
- Node.js 22
- Docker Desktop with Docker Compose

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/ramnathshanbhag2005/FixRight.git
cd FixRight
```

### 2. Configure environment variables

Copy the example environment file:

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Open `.env` and set your own strong local passwords.

### 3. Start PostgreSQL and Redis

```bash
docker compose up -d
```

### 4. Verify containers

```bash
docker compose ps
```

Both services should show healthy status.

### 5. Start the Node.js application

```bash
npm start
```

The API runs at:

http://localhost:3000

### 6. Test the API

Open the URL above in your browser or run:

```powershell
Invoke-RestMethod http://localhost:3000
```

Expected response:

```json
{
  "message": "FixRight API is running!",
  "status": "success",
  "version": "1.0.0"
}
```

## Local Service Ports

| Service | Host Port | Container Port |
|---|---:|---:|
| Node.js | 3000 | 3000 |
| PostgreSQL | 5433 | 5432 |
| Redis | 6380 | 6379 |

Note: PostgreSQL and Redis use alternate host ports to avoid conflicts with existing local services.

## Stop Services

```bash
docker compose down
```

To stop services and retain database data, do not add `-v`.

## Security

- Never commit `.env`.
- Use your own local passwords.
- Do not upload production credentials or customer data.
- `.env.example` contains placeholders only.
