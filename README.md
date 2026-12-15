# Nik | Blog

A responsive, CMS-driven blogging application built with React, Material UI, Apollo Client, GraphQL, and Hygraph. The application allows readers to discover articles, explore author profiles, read rich-text content, and submit comments associated with individual posts.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black) ![Material UI](https://img.shields.io/badge/Material_UI-9-007FFF?logo=mui) ![GraphQL](https://img.shields.io/badge/GraphQL-E10098?logo=graphql) ![Apollo Client](https://img.shields.io/badge/Apollo_Client-4-311C87?logo=apollographql) ![Hygraph](https://img.shields.io/badge/CMS-Hygraph-635BFF) ![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)

## Table of contents

- [Project overview](#project-overview)
- [Features](#features)
- [Screenshots](#screenshots)
- [Technology stack](#technology-stack)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Routing and components](#routing-and-components)
- [Hygraph content modeling](#hygraph-content-modeling)
- [GraphQL operations](#graphql-operations)
- [Comment workflow](#comment-workflow)
- [UI and responsive design](#ui-and-responsive-design)
- [Getting started](#getting-started)
- [Troubleshooting](#troubleshooting)
- [Learning outcomes](#learning-outcomes)
- [Future improvements](#future-improvements)
- [Developer](#developer)

## Project overview

Nik | Blog is a personal frontend development portfolio project focused on integrating a React single-page application with a GraphQL-based headless content management system. Rather than storing articles in static JavaScript files, the application retrieves content, author details, and comments from Hygraph. Editorial content can therefore be maintained independently of the React presentation layer.

The project demonstrates component-based architecture, dynamic routing, relational content modeling, parameterized GraphQL queries, mutations, client-side caching, responsive layouts, and controlled form inputs. The backend is provided by Hygraph; this repository contains the frontend rather than a custom server or database implementation.

## Features

### Article discovery

- Retrieve articles dynamically using Apollo Client and GraphQL.
- Display article titles, cover images, author names, and avatars in reusable cards.
- Navigate to individual articles using human-readable slugs.
- Browse articles in a responsive grid with consistent card heights within each row.

### Author directory and profiles

- Browse an author directory with avatars and names.
- Open a dedicated author profile using a dynamic route.
- Display the author's professional field, biography, and associated articles.
- Reuse the same article card component on the home page and author pages.

### Article detail pages

- Load the selected article using its slug as a GraphQL variable.
- Display a cover image, title, author information, and rich-text article body.
- Sanitize CMS-provided HTML before rendering it.
- Return to the previous page through a back navigation control.

### Reader comments

- Submit a name, email address, and comment through controlled React inputs.
- Check that required fields are populated before submission.
- Create a comment and associate it with the relevant post through a GraphQL mutation.
- Disable the submit button while the mutation is pending.
- Display warning and successful-submission notifications.
- Retrieve comments belonging to the current post and display the commenter's initial, name, and text.
- Show a submission confirmation indicating that the comment is awaiting approval. Actual publication and moderation depend on the Hygraph configuration.

### User interface

- Shared sticky header and footer.
- Responsive Material UI Grid layouts.
- Custom Nunito typography with locally loaded font weights.
- Reusable loading spinner and article cards.
- Loading and basic error states in the main listing components and author detail page.

## Screenshots

Add screenshots to a `screenshots/` directory at the repository root, then uncomment the corresponding Markdown image lines below. The filenames are suggested placeholders, not existing assets.

### Home page — article grid and author directory

![Home page](screenshots/homepage.png)

### Article detail page

![Article detail](screenshots/article-details.png)

### Author profile and associated articles

![Author profile](screenshots/author-profile.png)

### Comment form and published comments

![Comment form](screenshots/comment-form.png)
![Published comments](screenshots/comments.png)

<!-- ### Responsive mobile layout -->

<!-- ![Mobile layout](screenshots/mobile.png) -->

### Hygraph content management and API playground

![Hygraph CMS](screenshots/hygraph-cms.png)
![GraphQL Playground](screenshots/graphql-playground.png)

## Technology stack

The versions below reflect the dependency declarations in `package.json`, not necessarily the exact installed versions on every machine.

| Technology | Declared version | Responsibility |
| --- | --- | --- |
| React / React DOM | ^19.3.1 | Component rendering and local state |
| JavaScript | ES6+ | Application logic |
| Material UI / MUI Icons | ^9.6.0 | UI components, layout, icons, theme |
| Emotion React / Styled | ^11.14.0 / ^11.14.1 | Styling engine |
| Apollo Client | ^4.3.9 | GraphQL requests and in-memory caching |
| GraphQL | ^16.15.0 | Query and mutation language |
| Hygraph | Hosted CMS | Content models, assets and GraphQL API |
| React Router DOM | ^7.18.7 | Client-side navigation |
| React Toastify | ^11.2.0 | Submission notifications |
| React Loader Spinner | ^8.0.2 | Loading indicator |
| sanitize-html | ^2.18.2 | HTML sanitization |
| React Scripts | 5.0.1 | Development and production build tooling |
| Nunito | Local TTF assets | Custom typography |

## Architecture

```mermaid
flowchart LR
    U[Reader] --> R[React application]
    R --> RT[React Router]
    RT --> P[Home / Article / Author pages]
    P --> C[Reusable MUI components]
    P --> A[Apollo Client]
    A <--> M[InMemoryCache]
    A <-->|GraphQL over HTTP| H[Hygraph Content API]
    E[CMS editor] --> H
    H --> D[Posts / Authors / Comments / Assets]
```

The application separates presentation, routing, GraphQL operation definitions, and theme configuration. `src/index.js` initializes Apollo Client with `HttpLink` and `InMemoryCache`, then wraps the application in the providers required for data access, navigation, and styling.

```jsx
<ApolloProvider client={client}>
  <BrowserRouter>
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
  </BrowserRouter>
</ApolloProvider>
```

Apollo Client supplies GraphQL data to components via `useQuery` and `useMutation`. The in-memory cache can reuse query results according to Apollo's cache policies; it is not persistent local storage. React Router maps URLs to pages, and the MUI theme centralizes typography settings.

## Project structure

```text
nik-blog/
├── public/
├── src/
│   ├── components/
│   │   ├── authors/
│   │   │   ├── AuthorPage.js
│   │   │   └── Authors.js
│   │   ├── blog/
│   │   │   ├── BlogPage.js
│   │   │   └── Blogs.js
│   │   ├── comment/
│   │   │   ├── CommentForm.js
│   │   │   └── Comments.js
│   │   ├── home/
│   │   │   └── HomePage.js
│   │   ├── layout/
│   │   │   ├── Header.js
│   │   │   ├── Footer.js
│   │   │   └── index.js
│   │   └── shared/
│   │       ├── CardEL.js
│   │       └── Loader.js
│   ├── fonts/
│   │   └── Nunito/
│   ├── graphql/
│   │   ├── mutation.js
│   │   └── queries.js
│   ├── mui/
│   │   └── theme.js
│   ├── styles/
│   │   ├── font.css
│   │   └── index.css
│   ├── App.js
│   └── index.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

Generated dependencies, individual font files, public boilerplate assets, and local environment configuration are omitted from this tree for readability.

## Routing and components

| Route | Component | Purpose |
| --- | --- | --- |
| `/` | `HomePage` | Author directory and article feed |
| `/blogs/:slug` | `BlogPage` | Individual article and its comments |
| `/authors/:slug` | `AuthorPage` | Author profile and associated articles |

The `Layout` component supplies the common header and footer. Internal navigation uses React Router `Link`; detail pages read the dynamic slug with `useParams()`. The article page also uses `useNavigate()` to return to the previous history entry.

| Component | Responsibility |
| --- | --- |
| `HomePage` | Compose author and article sections |
| `Blogs` | Fetch posts and map them into a responsive grid |
| `Authors` | Fetch authors and render links with dividers |
| `AuthorPage` | Fetch author details, render biography and article collection |
| `BlogPage` | Fetch article details and compose content and comments |
| `CardEL` | Reusable article preview with optional author header |
| `CommentForm` | Manage input state and execute the create-comment mutation |
| `Comments` | Fetch and render comments associated with a post |
| `Loader` | Shared TailSpin loading indicator |
| `Header`, `Footer`, `Layout` | Consistent page framing |

For example, the article feed passes each post's properties directly to the shared card using JSX spread syntax:

```jsx
{data.posts.map((post) => (
  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={post.id}>
    <CardEL {...post} />
  </Grid>
))}
```

On an author page, the same card receives the title, slug, and cover image explicitly. Its optional author header avoids repeating the author's identity on every card.

## Hygraph content modeling

The following model summary is derived from the application's actual GraphQL operations. It describes the fields used by the frontend, rather than a complete export of the remote CMS schema.

| Model | Fields consumed or written by the frontend |
| --- | --- |
| Author | `id`, `name`, `slug`, `field`, `avatar.url`, `description.html`, `post` |
| Post | `id`, `slug`, `title`, `coverPhoto.url`, `author`, `content.html` |
| Comment | `id`, `name`, `email` (mutation input), `text`, `post` |
| Asset | `url` for images and avatars |

An author profile can expose multiple related posts. Articles expose related author information, and each submitted comment is connected to its target post. The queries use inline fragments (`... on Author`) and model-specific relation input syntax where required by the Hygraph schema.

Rich-text fields are retrieved as HTML. The frontend calls `sanitizeHtml()` before passing the result to React's `dangerouslySetInnerHTML`:

```jsx
<div
  dangerouslySetInnerHTML={{
    __html: sanitizeHtml(content.html),
  }}
/>
```

The same approach is used for author biographies. Sanitization reduces the risk of unsafe HTML rendering; it is not a substitute for secure CMS permissions or a complete security review.

## GraphQL operations

All read operations are centralized in `src/graphql/queries.js`; the write operation is in `src/graphql/mutation.js`.

| Operation constant | Type | Variables | Purpose |
| --- | --- | --- | --- |
| `GET_BLOGS_INFO` | Query | None | Fetch article previews and author information |
| `GET_AUTHORS_INFO` | Query | None | Fetch the author directory |
| `GET_AUTHOR_INFO` | Query | `slug` | Fetch an author profile and related posts |
| `GET_POST_INFO` | Query | `slug` | Fetch article title, content, cover and author |
| `GET_POST_COMMENTS` | Query | `slug` | Fetch comments connected to a specific post |
| `SENT_COMMENT` | Mutation | `name`, `email`, `text`, `slug` | Create and connect a comment |

### Fetch article previews

```graphql
query {
  posts {
    id
    slug
    title
    coverPhoto {
      url
    }
    author {
      ... on Author {
        name
        avatar {
          url
        }
      }
    }
  }
}
```

### Fetch a single article by slug

```graphql
query getPost($slug: String!) {
  post(where: { slug: $slug }) {
    author {
      ... on Author {
        name
        avatar { url }
        field
      }
    }
    content { html }
    coverPhoto { url }
    title
  }
}
```

The route parameter is passed to the operation through Apollo's `variables` option:

```jsx
const { slug } = useParams();
const { loading, data, error } = useQuery(GET_POST_INFO, {
  variables: { slug },
});
```

This example uses the correct Apollo `error` property; the current `BlogPage.js` requires a small correction from `errors` to `error`.

### Fetch comments for a specific post

```graphql
query getPostComments($slug: String!) {
  comments(where: { post: { Post: { slug: $slug } } }) {
    name
    text
    id
  }
}
```

The public-facing comment query requests names and comment text, not email addresses.

### Create a comment

```graphql
mutation sendComment(
  $name: String!
  $email: String!
  $text: String!
  $slug: String!
) {
  createComment(
    data: {
      name: $name
      email: $email
      text: $text
      post: { connect: { Post: { slug: $slug } } }
    }
  ) {
    id
  }
}
```

The mutation sends the form values and connects the new comment to an existing post by its unique slug. The response requests only the created comment ID.

## Comment workflow

```mermaid
flowchart TD
    A[Enter name, email and comment] --> B{All fields populated?}
    B -->|No| C[Warning toast]
    B -->|Yes| D[Execute createComment mutation]
    D --> E[Disable submit while loading]
    E --> F{Mutation succeeds?}
    F -->|Yes| G[Submission success notification]
    G --> H[CMS publication / moderation if configured]
    H --> I[Comment available to published-content query]
    F -->|No| J[Mutation error available from Apollo]
```

`CommentForm` uses three independent `useState` values and calls `sendComment({ variables: { name, email, text, slug } })`. It checks for non-empty fields and displays a warning when a required value is missing. During submission, the button changes to `Sending...` and is disabled.

The current mutation creates a comment but does not publish it. The success message tells the reader that approval is pending. A CMS editor can publish an approved comment if the project is configured for this workflow. The comments query does not explicitly select a content stage, so visibility depends on the API's default stage and permissions. Automatic comment refresh, robust failure feedback, and form reset are not currently implemented.

## UI and responsive design

The home page uses a 12-column Material UI Grid. At the `md` breakpoint and above, the author directory occupies three columns and the article feed occupies nine. On smaller screens the two sections stack vertically.

Article cards use the following breakpoint configuration:

| Breakpoint | Grid size | Cards per row |
| --- | --- | --- |
| `xs` | 12 | 1 |
| `sm` | 6 | 2 |
| `md` and above | 4 | 3 |

The cards use equal-height layout and flexible content to keep the Read More actions aligned within a row:

```jsx
<Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
  {/* Author header and cover image */}
  <CardContent sx={{ flexGrow: 1 }}>
    {/* Article title */}
  </CardContent>
  {/* Divider and action button */}
</Card>
```

`height: "100%"` fills the available Grid item height, while `flexGrow: 1` allows the content section to occupy remaining vertical space. The cover image uses a consistent height of 194 pixels. Cards are not truncated by a line clamp in the current implementation.

The custom theme in `src/mui/theme.js` uses Nunito with Roboto and Arial fallbacks. The local `@font-face` declarations register Light (300), Regular (400), and Bold (700). Component-level styling uses the MUI `sx` prop, including spacing, typography, shadows, borders, and Flexbox.

## Getting started

### Prerequisites

- Node.js and npm compatible with the project's React Scripts and dependency versions.
- Access to a Hygraph project with the required models, relations, and content.
- A Content API endpoint with appropriate read and comment-creation permissions.

### 1. Clone the repository

```bash
git clone https://github.com/MojtabaNabid/nik-blog.git
cd nik-blog
```

### 2. Install dependencies

```bash
npm ci
```

Use `npm install` if intentionally updating or regenerating the lockfile.

### 3. Configure the GraphQL endpoint

Create or update a `.env.local` file in the project root:

```dotenv
REACT_APP_GRAPHCMS_URI=https://YOUR-HYGRAPH-CONTENT-API-ENDPOINT
```

The variable name matches `src/index.js` exactly. Restart the development server after editing environment variables.

The current application uses this value as the Apollo HTTP endpoint:

```js
const client = new ApolloClient({
  link: new HttpLink({
    uri: process.env.REACT_APP_GRAPHCMS_URI,
  }),
  cache: new InMemoryCache(),
});
```

The current client does not attach an authorization header. Configure read access to published content appropriately in Hygraph. For comment creation, use narrowly scoped permissions and a controlled moderation workflow; for a production deployment, prefer a server-side submission endpoint with validation and abuse prevention instead of exposing broad mutation access to anonymous clients.

**Security note:** Create React App embeds `REACT_APP_*` values into the browser bundle. Never put private API tokens in these variables. The current repository tracks a `.env` file; avoid committing secrets and review the file and its history before publishing credentials. Add `.env` to `.gitignore` if it is intended to be local-only and use an `.env.example` containing placeholders instead.

### 4. Prepare Hygraph content

Create compatible Author, Post, and Comment models and the asset and rich-text fields listed above. Ensure slugs are unique where used in `where` and `connect` inputs. Add authors and posts, establish their relationships, upload images, and publish sample editorial content. Test the queries in the Hygraph API Playground before connecting the frontend.

### 5. Run locally

```bash
npm start
```

Open `http://localhost:3000` (the default development URL).

### Available scripts

| Command | Purpose |
| --- | --- |
| `npm start` | Start the development server |
| `npm run build` | Create an optimized production build in `build/` |
| `npm test` | Run the React Scripts test runner |
| `npm run eject` | Expose the build configuration (irreversible; generally unnecessary) |

Testing-library dependencies are present, but no dedicated test files were found in the reviewed source tree.

### Deployment

The production build can be hosted on a static hosting provider. Configure a single-page application fallback to `index.html` so direct navigation to `/blogs/:slug` and `/authors/:slug` works. Provide the GraphQL endpoint at build time. No live deployment is documented here because a deployed URL has not been verified.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| GraphQL returns HTTP 400 | Validate the operation in API Playground, variable names and types, and relation input structure. |
| Articles or authors do not appear | Check the endpoint, published content, API read permissions, and model field names. |
| Comment creation fails | Check `variables`, required input fields, the target slug, and comment creation permissions. |
| Submitted comment does not appear | Check publication status, content stage, and whether the comments query has been refreshed. |
| Direct detail-page URL returns 404 after deployment | Configure the host's SPA fallback. |
| Font weight is not applied | Check local font loading, `@font-face` declarations, and the MUI `sx` property. |

## Learning outcomes

This project provided practical experience with:

- React functional components, reusable UI components, JSX spread props, and controlled inputs.
- GraphQL selection sets, variables, inline fragments, relational queries, and mutations.
- Apollo Client provider configuration, HTTP links, in-memory caching, and asynchronous request states.
- Headless CMS integration and separation of content management from frontend rendering.
- Dynamic slug-based navigation with React Router.
- Responsive layouts with MUI Grid, Flexbox, and theme-based styling.
- Rendering sanitized rich-text HTML and handling user-generated content.
- Managing form submission feedback and preventing repeated submissions while a request is pending.

<!-- ## Future improvements

The following are proposed improvements, not features claimed to be already implemented:

- Improve error and empty states, including missing articles and authors.
- Correct the `errors` destructuring in `BlogPage` and guard failed requests in `Comments`.
- Move success toast side effects out of the render body; catch mutation failures, reset the form after success, and validate email format and whitespace.
- Add unique input IDs, accessible form feedback, and keyboard-accessible back navigation.
- Add explicit content-stage handling, comment moderation safeguards, rate limiting, and server-side validation.
- Add search, filtering, pagination, and optional article publication dates.
- Improve mobile author-profile sizing and handle very long card titles.
- Add unit and integration tests for routes, forms, and mocked GraphQL requests.
- Review dependency compatibility and consider migrating from Create React App to Vite.
- Add deployment documentation, a verified live demo, and project screenshots. -->

## Developer

**Mojtaba (Nik) Nabid**

Frontend development portfolio project — December 2026.

- GitHub: [MojtabaNabid](https://github.com/MojtabaNabid)
- Repository: [nik-blog](https://github.com/MojtabaNabid/nik-blog)

