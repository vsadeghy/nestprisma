# nestprisma

## Setup Instructions

### Prerequisites
- Node.js
- pnpm
- a running SQL server

### Environment Variables
- copy .env.example to .env and fill in the values

### Installation
```bash
    pnpm install
    pnpm prisma generate
    pnpm prisma migrate dev
    pnpm start:dev
```

## API Endpoints

### POST /users/register
logs in automatically on register
```json
{
    "name": "my name",
    "email": "mail@example.com",
    "password": "securepassword"
}
```

Response: 200
```json
{
  "access_token": "$jwttoken"
}
```

### POST /users/login
```json
{
    "email": "mail@example.com",
    "password": "securepassword"
}
```

Response: 200
```json
{
  "access_token": "$jwttoken"
}
```

### POST /users/validate-token
```json
{
  "access_token": "$jwttoken"
}
```

Response: 200
`true` or `false`

### GET /users

Response: 200
```json
[
  {
    "id": "1",
    "name": "John Doe",
    "email": "john@example.com",
    "password": "$hashedpassword"
    "createdAt": "date",
  },
  {
    "id": "2",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "password": "$hashedpassword"
    "createdAt": "date",
  }
]
```

### GET /users/:id

Response: 200
```json
{
  "id": "1",
  "name": "John Doe",
  "email": "john@example.com",
  "password": "$hashedpassword"
  "createdAt": "date",
}
```

### PATCH /users/:id
optional fields
```json
{
  "name": "John Doe",
  "email": "john@example.com",
}
```

Response: 200
```json
{
  "id": "1",
  "name": "John Doe",
  "email": "john@example.com",
  "password": "$hashedpassword"
  "createdAt": "date",
}
```

### DELETE /users/:id

Response: 200
```json
{
  "id": "1",
  "name": "John Doe",
  "email": "john@example.com",
  "password": "$hashedpassword"
  "createdAt": "date",
}
```
