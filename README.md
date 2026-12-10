# Products API

A REST API built with NestJS, TypeScript, and MongoDB. It provides product, employee, and department endpoints.

## Requirements

- Node.js 20.19+ (or 22.12+)
- npm
- A running MongoDB database

## Set up and run

1. Open a terminal in the `products_api` folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a file named `.env` in the project root and set your MongoDB connection string. `PORT` is optional and defaults to `3000`:

   ```env
   DATABASE_URL=mongodb://127.0.0.1:27017/products_api
   PORT=3000
   ```

   Make sure MongoDB is running and the connection string is valid.

4. Start the API in development mode:

   ```bash
   npm run start:dev
   ```

   The server listens at `http://localhost:3000` by default (or the port set in `.env`).

To build and run the production version:

```bash
npm run build
npm run start:prod
```

## API endpoints

All endpoints use the server address, for example `http://localhost:3000`.

| Method | Path | Description | Access |
| --- | --- | --- | --- |
| GET | `/products` | Returns the sample product list (currently held in code). | Public |
| POST | `/departments` | Creates a department. Send JSON such as `{"name":"Sales"}`. | Public |
| GET | `/departments/:id` | Gets a department and its employees by MongoDB ID. | Public |
| POST | `/employees` | Creates an employee. | Public |
| PUT | `/employees/:id` | Updates an employee by MongoDB ID. | Admin header required |
| DELETE | `/employees/:id` | Deletes an employee by MongoDB ID. | Admin header required |
| GET | `/employees/admin` | Returns a simple admin message. | Admin header required |

For admin-only routes, include this request header:

```text
x-user-role: admin
```

Employee creation expects `name`, `email`, and `age` (18 or older). `departmentId` is optional. The API validates request bodies and wraps successful responses in `{ "success": true, "data": ... }`.

## Project files

```text
src/
  main.ts                         Starts the app and registers validation,
                                  exception handling, and response formatting
  app.module.ts                   Root module, environment config, MongoDB,
                                  feature modules, and request logger
  app.controller.ts               Example root controller (not registered in AppModule)
  app.service.ts                  Example root service
  products/                       Product endpoint and sample product data
    products.controller.ts        Handles GET /products
    products.service.ts            Returns the sample product list
    products.module.ts             Registers the product controller and service
  employees/                      Employee endpoints and MongoDB model
    employees.controller.ts        Handles employee routes
    employees.service.ts            Creates, updates, and deletes employees
    employees.module.ts             Registers employee-related providers and models
    dto/                            Validates employee create and update data
    schemas/                        Defines the Employee MongoDB schema
  departments/                     Department endpoints and MongoDB model
    departments.controller.ts       Handles department routes
    departments.service.ts           Creates and retrieves departments
    departments.module.ts            Registers department-related providers and models
    schemas/                         Defines the Department MongoDB schema
  common/                           Shared request and response components
    filters/http-exception.filter.ts Formats API errors
    guards/admin.guard.ts            Restricts routes to x-user-role: admin
    interceptors/response.interceptor.ts Wraps successful responses
    middleware/logger.middleware.ts Logs each incoming request
test/
  app.e2e-spec.ts                  End-to-end test
  jest-e2e.json                    End-to-end Jest configuration
jest.config.ts                     Unit-test Jest configuration
nest-cli.json                      NestJS CLI configuration
package.json                       Dependencies and common commands
tsconfig.json                      TypeScript configuration
tsconfig.build.json                TypeScript build configuration
```

## Tests and checks

```bash
npm test             # Unit tests
npm run test:e2e     # End-to-end tests
npm run test:cov     # Tests with coverage
npm run lint         # Lint source and test files
```

The application connects to MongoDB during startup, so a valid `DATABASE_URL` is needed when running the API and end-to-end tests.