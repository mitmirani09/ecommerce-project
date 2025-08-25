# Testing Documentation

## Overview

This document describes the testing setup and strategy for the Nike Product Catalog application.

## Testing Stack

- **Jest**: JavaScript testing framework
- **React Testing Library**: Testing utilities for React components
- **@testing-library/jest-dom**: Custom Jest matchers for DOM elements

## Test Structure

```
src/
├── components/
│   └── __tests__/
│       ├── ProductCard.test.tsx
│       └── ProductGrid.test.tsx
└── lib/
    └── stores/
        └── __tests__/
            └── product-store.test.ts
```

## Available Test Commands

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage report
npm run test:coverage

# Verify application setup
npm run verify:setup
```

## Test Coverage

The current test suite covers:

- **ProductCard Component**: Rendering, price formatting, image handling, add to cart functionality
- **ProductGrid Component**: Product display, loading states, empty states, grid layout
- **Product Store**: State management, actions, and store initialization

## Component Testing

### ProductCard Tests

- ✅ Renders product information correctly
- ✅ Handles missing images gracefully
- ✅ Formats prices correctly
- ✅ Shows add to cart button when callback provided

### ProductGrid Tests

- ✅ Renders all products in grid layout
- ✅ Shows loading skeleton when loading
- ✅ Shows empty state when no products
- ✅ Applies correct responsive grid classes

### Store Testing

- ✅ Initializes with empty state
- ✅ Sets products correctly
- ✅ Manages loading state
- ✅ Handles error state

## Environment Configuration

### Required Environment Variables

```bash
# Database Configuration
DATABASE_URL="postgresql://username:password@host:port/database?sslmode=require"

# Better Auth Configuration
BETTER_AUTH_SECRET="your-secret-key-here"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:3000"

# Development Configuration
NODE_ENV="development"
```

### Environment Setup Verification

Run the setup verification script to ensure all required configurations are in place:

```bash
npm run verify:setup
```

This will check:
- Environment file exists
- Required dependencies are installed
- Configuration files are present
- Component files exist
- Test files are configured
- Environment variables are set

## Testing Best Practices

1. **Component Testing**: Focus on user interactions and visual output
2. **Store Testing**: Test state changes and action dispatching
3. **Mocking**: Use Jest mocks for external dependencies
4. **Coverage**: Aim for high test coverage on critical components
5. **Environment**: Use test-specific environment configurations

## Database Testing

For database-related testing, use the following approach:

1. **Unit Tests**: Mock database calls in component tests
2. **Integration Tests**: Use test database for service layer testing
3. **Setup Verification**: Use verification scripts to check configuration

## Continuous Integration

The test suite is designed to run in CI/CD environments:

- All tests pass without external dependencies
- Environment variables can be configured per environment
- Coverage reports are generated for monitoring

## Troubleshooting

### Common Issues

1. **Module Resolution**: Ensure Jest configuration includes proper module mapping
2. **Environment Variables**: Check that all required env vars are set
3. **Database Connection**: Use mocks for unit tests, real DB for integration tests
4. **Next.js Image Component**: Test image presence rather than exact src attributes

### Debug Commands

```bash
# Run specific test file
npm test ProductCard.test.tsx

# Run tests with verbose output
npm test -- --verbose

# Run tests and update snapshots
npm test -- --updateSnapshot
```