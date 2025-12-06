# Job Postings XML Service

REST API that serves paginated job postings from MongoDB and returns either XML (default) or JSON. Written in TypeScript/Express with a small Clean Architecture layout.

## Project overview

- Single endpoint `GET /api/v1/job-postings` with pagination (`page`, `pageSize`) and format negotiation (`format=json` or `Accept: application/json`).
- Uses MongoDB with a repository layer and DI (`tsyringe`) to keep the core/domain independent of Express or Mongoose.
- Formatters implement a strategy pattern to output XML or JSON while sharing pagination metadata.
- Seed script ships with realistic postings so you can populate the database quickly.

## How to run the app

### Docker Compose
1) Prereqs: Docker + Docker Compose.
2) From the repo root, start everything (API + Mongo):
   ```bash
   docker-compose up --build
   ```
   - API available at http://localhost:3000/api/v1/job-postings
   - MongoDB exposed on 27017 for inspection if needed.
3) (Optional) Seed sample data after containers are up:
   ```bash
   docker-compose run --rm app npx ts-node scripts/seed.ts
   ```
4) Stop when done:
   ```bash
   docker-compose down
   ```

## Architecture and key decisions

- **Clean Architecture slices**: API layer (Express routes/controllers), core use case + entity, infrastructure adapters (Mongoose repository, XML/JSON formatters), shared utilities (logging, errors, config).
- **Dependency Injection**: `tsyringe` container wires controllers, use cases, repositories, and formatters; promotes testability and swapping implementations.
- **Repository pattern**: `JobPostingRepository` hides Mongo/Mongoose details from the domain model and pagination logic.
- **Format strategy**: `FormatterFactory` selects XML or JSON formatter based on query param or `Accept` header; XML is the default to match the schema-first requirement.
- **Configuration safety**: `.env` values are validated with Joi (`src/config/app.config.ts`); `MONGODB_URI` is required before the server will start.
- **Resilience**: Mongo connection uses retry logic and graceful shutdown hooks to keep the process stable during restarts.

## API quick reference

- `GET /api/v1/job-postings`
  - Query: `page` (default 1), `pageSize` (default 10, max 100), `format` (`xml`|`json`)
  - Headers: `Accept: application/json` or `application/xml` (if you prefer header negotiation)
  - Returns: list of postings plus pagination metadata; XML is returned when no preference is provided.

