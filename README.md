# Job Posting App

A full-stack job posting and application platform built with React + Vite, Tailwind CSS, Clerk for authentication, and Supabase for database and storage.

This README explains the architecture, setup, environment variables, data model, available routes, and development workflow.


## Tech Stack

- React 19 + Vite 7
- Tailwind CSS 4 (with @tailwindcss/vite)
- React Router 7
- Clerk (Auth, SignIn UI, User menu)
- Supabase (Database, Storage)
- Radix UI primitives (Select, Drawer, etc.)
- Lucide Icons
- React Hook Form + Zod (form validation)
- @uiw/react-md-editor (Markdown editor for job requirements)
- Embla carousel (landing logos)


## Project Structure

- index.html — Vite entry HTML
- src/main.jsx — App entry, wraps with ClerkProvider
- src/App.jsx — Router definitions and ThemeProvider + Toaster
- src/layout/app-layout.jsx — Shell layout (Header, Footer, Outlet)
- src/components/
  - header.jsx — Navigation bar, SignIn overlay, user menu based on role
  - job-card.jsx — Job card UI
  - apply-job.jsx — Drawer to apply to a job (React Hook Form + Zod)
  - protected-route.jsx ��� Redirects unauth users to sign-in
  - theme-provider.jsx — Simple light/dark/theme provider
  - ui/ — Headless UI primitives built on Radix
- src/pages/
  - landing.jsx — Landing page with hero, logos carousel, and FAQ
  - joblisting.jsx — Filterable job list (search, location, company)
  - job.jsx — Job detail page, includes apply drawer and admin status control
  - post-job.jsx — Drawer-based job creation form
  - saved-job.jsx — Applicants table view (admin)
  - JobAdmin.jsx — Admin page with job posting shortcut and applications table
  - my-jobs.jsx, onboarding.jsx — Placeholders
- src/api/
  - apiJobs.js — Jobs CRUD and queries
  - apiCompanies.js — Companies read/insert with logo upload
  - apiApplications.js — Apply to job with resume upload
- src/hooks/use-fetch.jsx — Fetch helper that injects Clerk JWT into Supabase
- src/utils/supabase.js — Supabase singleton client with auth token injection
- src/data/companies.json, faqs.json — Assets for landing page
- src/lib/utils.js — Tailwind merge helpers
- tailwind.config.jsx — Tailwind configuration (dark mode, paths)
- vite.config.js — Vite plugins, path alias @ -> ./src


## Environment Variables

Create a .env file in the project root with:

- VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
- VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
- VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

Note: The app throws an error in main.jsx if VITE_CLERK_PUBLISHABLE_KEY is missing.


## Clerk + Supabase Integration

This project uses Clerk for authentication and obtains a short-lived JWT per request to call Supabase directly from the browser. The pattern is:

- use-fetch.jsx gets a Clerk session token via session.getToken({ template: 'supabase' })
- utils/supabase.js injects this token into the Authorization header for all Supabase requests

Required steps:

1) In Clerk Dashboard
- Create a JWT template named supabase
- Follow Clerk docs for integrating with Supabase (JWKS, audience, claims) so Supabase can validate the JWT

2) In Supabase Dashboard
- Configure JWT auth to trust the Clerk JWKS (External JWT) so RLS policies can read auth claims
- Create the two public storage buckets used below: resumes and company-logo

References
- Clerk: https://clerk.com/docs/integrations/supabase
- Supabase External JWT: https://supabase.com/docs/guides/auth/auth-clients#external-jwt


## Database Schema (expected)

Tables (minimum fields used by the app):

- companies
  - id (PK)
  - name (text)
  - logo_url (text)

- jobs
  - id (PK)
  - title (text)
  - description (text)
  - requirements (text, markdown)
  - location (text)
  - company_id (FK -> companies.id)
  - isOpen (boolean, default true)
  - recruiter_id (text; Clerk user id of the recruiter)

- applications
  - id (PK)
  - job_id (FK -> jobs.id)
  - candidate_id (text; Clerk user id)
  - name (text)
  - experience (integer)
  - skills (text)
  - education (text)
  - status (text, e.g. applied)
  - resume_path (text; public URL from storage)
  - created_at (timestamp)

Storage buckets
- resumes (public) — to store uploaded resumes
- company-logo (public) — to store uploaded company logos

Important: The code reads job.company via Supabase select join as company:companies(name, logo_url) and expects applications to be available via select("*, applications: applications(*)").

Note: In pages/job.jsx the property is referenced as recruter_id while post-job uses recruiter_id. Align the DB column and code to one name (prefer recruiter_id) to ensure the recruiter-only controls display correctly.


## Features and Flow

- Authentication
  - ClerkProvider wraps the app; SignIn appears as an overlay when visiting protected pages while logged out
  - ProtectedRoute redirects to '/?sign-in=true' that triggers the SignIn overlay in the header
  - Header shows an admin dropdown if user.publicMetadata.role === 'admin'

- Landing page
  - Hero CTA, company logos carousel, FAQ

- Job Listing (/jobs or /job-listing)
  - Search by title, filter by location and company
  - Loads companies list to populate the company filter

- Job Detail (/job/:id)
  - Displays job details, company logo, applicant count, and status
  - Non-recruiters can apply via a Drawer (upload resume)
  - Recruiters can set the hiring status open/closed

- Post Job (/post-job, or inline drawer in /view-jobs)
  - Drawer UI with validation; writes to jobs table

- Applications
  - /saved-jobs: Admin-oriented table listing all applications with download and delete
  - /view-jobs: Admin page that lists applications and provides quick Post Job access


## Routing

Routes (src/App.jsx):
- '/' — LandingPage
- '/onboarding' — ProtectedRoute; placeholder
- '/jobs' — ProtectedRoute; JobListing
- '/job/:id' — ProtectedRoute; JobPage
- '/post-job' — ProtectedRoute; PostJob
- '/saved-jobs' — ProtectedRoute; Applicants table
- '/view-jobs' — ProtectedRoute; JobAdmin page
- '/my-jobs' — ProtectedRoute; placeholder
- '/job-listing' — ProtectedRoute; same as '/jobs'

Note: Both '/jobs' and '/job-listing' point to the Job Listing page.


## API Modules

- apiJobs.js
  - getJobs(token, { location, company_id, searchQuery }) — list jobs
  - getSingleJob(token, { job_id }) — job + company + applications
  - updateHiringStatus(token, { job_id }, isOpen) — update isOpen
  - addNewJob(token, jobdata) — insert job

- apiCompanies.js
  - getCompanies(token) — list companies
  - addNewCompany(token, _, companyData) — upload logo to storage and insert company

- apiApplications.js
  - applyToJob(token, jobData) — upload resume and insert application

All API calls are executed through useFetch which injects the Clerk JWT into the Supabase client.


## UI Components

- Button, Select, Card, Drawer, Input, Label, Radio Group, Textarea — Declarative primitives composing the interface
- ThemeProvider — Adds 'light'/'dark' based on storageKey; default dark here

Styling
- Tailwind 4 with index.css defining CSS variables and theme tokens
- Vite plugin: @tailwindcss/vite


## Development

1) Install dependencies
- npm install

2) Create .env
- VITE_CLERK_PUBLISHABLE_KEY=...
- VITE_SUPABASE_URL=...
- VITE_SUPABASE_ANON_KEY=...

3) Run dev server
- npm run dev

4) Build
- npm run build
- npm run preview


## Conventions and Aliases

- Path alias '@' -> './src' configured in vite.config.js and used throughout imports
- React Router with createBrowserRouter and RouterProvider
- useFetch abstracts token handling, loading and error state, and returns { fn, data, loading, error }


## Access Control and Roles

- Admin menu is toggled by Clerk user.publicMetadata.role === 'admin'
- You can set this in Clerk Dashboard on the user object (Public metadata)
- Example metadata: { "role": "admin" }


## RLS and Security (Supabase)

Example RLS ideas (you must adapt to your needs):
- jobs: insert only if auth.uid() matches recruiter_id and user has admin role claim
- applications: insert for authenticated users; select by recruiter on the job or by candidate_id == auth.uid()
- Storage: resumes and company-logo buckets are public in this app; for production consider private buckets with signed URLs

Ensure your External JWT integration is working so auth.uid() reflects the Clerk user id when enforcing policies.


## Known Issues / TODOs

- recruiter_id naming vs recruter_id usage mismatch in job.jsx. Standardize to recruiter_id everywhere.
- onboarding.jsx and my-jobs.jsx are placeholders
- Header's Post a Job button is commented out; the JobAdmin page provides Post Job inline
- Consider improving filtering (case-insensitive location; more fields)
- Consider using pagination or infinite scroll for jobs
- Add edit/delete for jobs for recruiters
- Add status workflow for applications


## Assets and Public Files

- public/logo_icon_text_only.png — Header logo
- public/Hirng-phote.webp — Landing image


## Linting

- npm run lint
- ESLint 9 with react-refresh and react-hooks plugins


## Deployment

- Any static host for Vite output (Vercel, Netlify, Cloudflare Pages)
- Provide runtime env vars via host settings
- Ensure Clerk frontend API is allowed for your deployed domain
- Ensure Supabase URL and anon key are configured as environment variables


## Credits

Built with love by Leart Musolli (see footer).
