# Person Manager Frontend

A TypeScript frontend application for managing person data.

## Prerequisites

- Node.js 18 or higher
- npm
- Docker and Docker Compose (for containerized deployment)

## Installation

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd Documents/FrontEndAPP
npm install
```

## Local Development

Start the development server:

```bash
npm start
```

This will launch the application at http://localhost:8080 with hot reloading enabled.

## Building for Production

Build the application:

```bash
npm run build
```

The compiled files will be available in the `dist` directory.

## Docker Deployment

Build and run the Docker container:

```bash
docker-compose up -d
```

The application will be available at http://localhost:80.

## Testing

Run the tests:

```bash
npm test
```

## Environment Variables

- `API_URL`: URL of the backend API (default: (https://talcrmapp.servehttp.com#/))

## Features

- View a list of persons with their ID, name, email, and age
- Add new persons to the database
- Delete existing persons from the database
- Responsive design for desktop and mobile devices
- Error handling and user notifications
