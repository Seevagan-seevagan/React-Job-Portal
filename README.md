<<<<<<< HEAD
# Job portal and Apply for job

Create the application that contains the following features and screens.

## Job List Screen

Create the job list screen with 4 or 5 jobs with sample static data. Add search textbox above the list to filter the jobs based on the title.

Every job list should have the apply for job action.

Show job details on modal when clicking the job title on any particular list.

### Attributes

1. Job Title (string)
1. Name of the company
1. Experience Required (number)
1. Skills Required(string - comma seperated)
1. Job Description (string)

## Apply for Job

Show the form to apply for a job on modal when the user clicks the Apply button from the job list. The form should contain the following attributes.

1. First Name (string)
1. Last Name (string)
1. Email (string)
1. About Me (string)

"Validate the above attributes"

After clicking the submit button the selected job need to marked as "applied". Then disable the apply button and show the applied tag on the list.

## Tech Stack

1. Use TypeScript instead of JavaScript.
1. Use redux for handle the state for application.
1. Use BootStrap for UI.

## Note

Do not need to persist the data and use the back-end server. Just use the reducers to handle the state.

## Assesment

- Using TypeScript - 15
- Using Redux - 25
- Using Bootstrap - 10
- Job List Screen(Based on layout and look) - 25
- Apply for Job (Design and funcationality) - 25
=======
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
>>>>>>> 89057da (Completed my Job App project)
