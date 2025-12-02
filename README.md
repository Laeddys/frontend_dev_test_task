This is a test task project built with Next.js 15, React 19, TypeScript, and TailwindCSS.
The project includes basic setup for UI components, product fetching, and search functionality.
Jest testing is configured, but current tests are not fully compatible with TypeScript.

## Build

```bash
npm run build
# or
yarn build
# or
pnpm build
# or
bun build
```

## Dev

Development

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment Variables

Create a .env.local file based on the example below:

# Public variables

NEXT_PUBLIC_API_URL=https://fakestoreapi.com

OR rename .env.example to .env.local

## Testing

Jest is included, along with React Testing Library.

Available commands:

```bash
npm test
npm run test:watch
npm run test:coverage
```

Jest does not fully support React 19 + TypeScript in this setup.
Tests may fail due to TypeScript compatibility issues.
