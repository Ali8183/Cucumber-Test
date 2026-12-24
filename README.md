# User management acceptance tests
Compare [Gherkin scenarios](cucumber/features/users.feature) and [Ruby step definitions](cucumber/features/step_definitions/users_steps.rb) with the [Cypress suite](cypress).

## Run Cypress
Use a local test instance of the user management application and a disposable database. Check the configured URLs in the specs before running scenarios that edit or remove records.

```sh
cd cypress
npm install
npm run cypress:open
```

Choose the users spec for interactive debugging or run `npm run cypress:run` for the full suite. Saved screenshots describe earlier runs. Check the current test output for pass and failure counts.
