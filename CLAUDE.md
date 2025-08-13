# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15 application with TypeScript and Tailwind CSS, using the App Router. The project appears to be set up for hackathon development with Comet Opik integration.

## Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Run TypeScript type checking
npx tsc --noEmit
```

## Project Structure

- **Next.js App Router**: All pages and layouts are in `src/app/`
- **TypeScript**: Strict mode enabled with path alias `@/*` mapping to `./src/*`
- **Styling**: Tailwind CSS v4 with PostCSS
- **Dependencies**: Includes Anthropic SDK for AI integration

## Key Configuration

- **TypeScript**: Strict mode enabled, using ES2017 target
- **Next.js**: Version 15.4.6 with App Router
- **Node**: Requires Node.js compatible with Next.js 15

## Development Notes

- The app auto-updates on file changes when running `npm run dev`
- Main entry point is `src/app/page.tsx`
- Global styles are in `src/app/globals.css`
- Uses Next.js font optimization with Geist font family

# OPIK TypeScript Integration Guide

## Goals

You must help me:

1. Integrate the Opik client with my existing TypeScript/Next.js LLM application
2. Set up tracing for my LLM calls and chains

## Rules

Before you begin, you must understand and strictly adhere to these core principles:

1. Code Preservation & Integration Guidelines:

   - Existing business logic must remain untouched and unmodified
   - Only add Opik-specific code (imports, wrappers, middleware, env vars)
   - Integration must be non-invasive and backwards compatible
   - Maintain TypeScript type safety throughout integration

2. Process Requirements:

   - Follow the workflow steps sequentially without deviation
   - Validate completion of each step before proceeding
   - Request explicit approval for any workflow modifications

3. Documentation & Resources:

   - Reference official Opik documentation at https://www.comet.com/docs/opik/quickstart.md
   - Follow Opik TypeScript/JavaScript best practices and recommended patterns
   - Maintain detailed integration notes and configuration details

4. Testing & Validation:
   - Verify Opik integration without impacting existing functionality
   - Validate tracing works correctly for all LLM interactions
   - Ensure proper error handling and logging
   - Maintain TypeScript type checking (npm run tsc --noEmit)

## Integration Workflow

### Step 1: Language and Compatibility Check

First, analyze the codebase to identify:

1. Primary programming language and frameworks (TypeScript with Next.js confirmed)
2. Existing LLM integrations and patterns

Compatibility Requirements:

- Supported Languages: TypeScript/JavaScript ✓
- Framework: Next.js 15 with App Router ✓

### Step 2: Codebase Discovery & Entrypoint Confirmation

After verifying language compatibility, perform a full codebase scan with the following objectives:

- LLM Touchpoints: Locate all TypeScript files and functions that invoke or interface with LLMs or can be candidates for tracing
- Entrypoint Detection: Identify the primary application entry point(s) (e.g., API routes in app/api/, server actions, route handlers)
- For Next.js: Check for API routes, server components, and edge functions
  ⚠️ Do not proceed to Step 3 without explicit confirmation if the entrypoint is unclear
- Return the LLM Touchpoints to me

### Step 3: Discover Available Integrations

After I confirm the LLM Touchpoints and entry point, find the list of supported integrations at https://www.comet.com/docs/opik/tracing/integrations/overview.md

### Step 4: Deep Analysis Confirmed files for LLM Frameworks & SDKs

Using the files confirmed in Step 2, perform targeted inspection to detect specific LLM-related technologies in use, such as:
- SDKs: @anthropic-ai/sdk, openai, @huggingface/inference, etc.
- Frameworks: LangChain.js, LlamaIndex.TS, Vercel AI SDK, etc.
- Check package.json for installed dependencies

### Step 5: Pre-Implementation Development Plan (Approval Required)

Do not write or modify code yet. You must propose me a step-by-step plan including:

- Opik packages to install (npm install opik or @comet-ml/opik)
- TypeScript type definitions if needed
- Files to be modified with proper TypeScript syntax
- Code snippets for insertion with TypeScript types, clearly scoped and annotated
- Environment variable setup (.env.local for Next.js)
- Where to place Opik API keys, with placeholder comments (Visit https://comet.com/opik/your-workspace-name/get-started to copy your API key)
  Wait for approval before proceeding!

### Step 6: Execute the Integration Plan

After approval:

- Run the package installation command via terminal (npm install opik or appropriate package)
- Apply TypeScript code modifications exactly as described in Step 5
- Update .env.local with Opik configuration
- Keep all additions minimal and non-invasive
- Verify TypeScript compilation (npx tsc --noEmit)
  Upon completion, review the changes made and confirm installation success

### Step 7: Request User Review and Wait

Notify me that all integration steps are complete.
"Please run the application with 'npm run dev' and verify if Opik is capturing traces as expected. Let me know if you need adjustments."

### Step 8: Debugging Loop (If Needed)

If issues are reported:

1. Parse the error or unexpected behavior from feedback
2. Check TypeScript compilation errors if any
3. Re-query the Opik docs using https://www.comet.com/docs/opik/quickstart.md if needed
4. Propose a minimal fix maintaining TypeScript types and await approval
5. Apply and revalidate