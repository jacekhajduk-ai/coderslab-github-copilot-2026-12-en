# Repository context for GitHub Copilot

## Scope

- This is the Coders Lab "Advanced Work with GitHub Copilot" workshop repository (9 December 2026).
- The exercise application is `app/` (`TodoApp.slnx`), a .NET 10, Angular 22, SQLite Clean Architecture solution.
- Treat `app/` as the application under change. Do not replace it with a new app or infer requirements from `course-materials/`.
- `app/AGENTS.md` is intentionally absent. Do not create it unless the user is explicitly doing that exercise.
- `course-materials/` contains historical examples, not requirements for `TodoApp`. Do not browse it during ordinary application work; open only a file the user explicitly names.
- Use only synthetic workshop data. Do not add credentials, private tickets, customer records, participant data, real organization code, or secrets.

## Build, run, and test

The repository root is the PowerShell working directory. Run commands in one block at a time because Windows PowerShell 5.1 is in use.

```powershell
dotnet build app/TodoApp.slnx
dotnet test app/tests/Application.UnitTests
```

Run one backend test or test class with the VSTest filter:

```powershell
dotnet test app/tests/Application.UnitTests/Application.UnitTests.csproj --filter "FullyQualifiedName=TodoApp.Application.UnitTests.Common.Mappings.MappingTests.ShouldHaveValidConfiguration"
dotnet test app/tests/Application.UnitTests/Application.UnitTests.csproj --filter "FullyQualifiedName~MappingTests"
```

Other test projects in `app/tests/` are `Application.FunctionalTests`, `Domain.UnitTests`, `Infrastructure.IntegrationTests`, `TestAppHost`, and `Web.AcceptanceTests`. Run only the project relevant to the change; discover exact NUnit test names with `--list-tests` when needed.

For the Angular client:

```powershell
Set-Location app/src/Web/ClientApp
npm ci
npm run build
npm test
```

`npm run build` runs the `prebuild` NSwag generation before `ng build`. There is no dedicated frontend lint script in `package.json`; the Angular build is the configured frontend compile check.

To run the complete stack locally:

```powershell
Set-Location app
aspire run
```

The recommended startup path is the .NET Aspire AppHost. `aspire run` may require the Aspire CLI and Docker/Podman. The AppHost project can also be started with:

```powershell
dotnet run --project app/src/AppHost
```

## High-level architecture

`app/TodoApp.slnx` contains a Clean Architecture split:

- `app/src/Domain/`: entities, domain events, value objects, enums, and domain exceptions. Domain objects such as `TodoList` and `TodoItem` own domain behavior; persistence details do not belong here.
- `app/src/Application/`: MediatR commands and queries, FluentValidation validators, mapping contracts, and application interfaces. Use cases are organized under `TodoLists/` and `TodoItems/` rather than by infrastructure concerns.
- `app/src/Infrastructure/`: EF Core/SQLite (`ApplicationDbContext`), entity configurations, save-change interceptors, and ASP.NET Identity. Register implementations through `DependencyInjection.cs`.
- `app/src/Web/`: ASP.NET Core minimal API endpoints, exception/problem-details handling, current-user services, OpenAPI configuration, and the Angular 22 client.
- `app/src/AppHost/`: Aspire orchestration for SQLite, the Web API, and Angular frontend.
- `app/tests/`: NUnit unit, functional, integration, and Playwright acceptance test projects.

The request flow is normally Angular -> generated TypeScript client -> minimal API endpoint -> MediatR -> application handler -> EF Core interface -> SQLite. Application handlers depend on `IApplicationDbContext`, not concrete infrastructure types.

The Web API uses endpoint groups implementing `IEndpointGroup`. Route extensions derive endpoint names from handler method names, which also drive OpenAPI operation IDs and NSwag client generation. Authorization on todo endpoints is expressed on the endpoint group or through application `[Authorize]` attributes.

`AddApplicationServices` registers AutoMapper, FluentValidation, MediatR handlers, and the pipeline behaviours (logging, authorization, validation, exception handling, and performance). Preserve these behaviours when adding new commands and queries instead of duplicating validation or authorization in endpoints.

## Key repository conventions

- Follow `app/.editorconfig`: C# uses 4-space indentation, file-scoped namespaces, LF line endings, and explicit types preferred by the existing style. JSON/XML/JavaScript use 2-space indentation.
- New application operations should follow the existing record + handler shape: command/query records implementing MediatR request types, handlers implementing `IRequestHandler<...>`, and validators beside commands/queries.
- Keep EF Core mapping in `Infrastructure/Data/Configurations/` and domain-to-DTO mapping in AutoMapper profiles under `Application/`. Domain value objects such as `Colour` should be used rather than raw strings in domain entities.
- `IApplicationDbContext` is the application-layer persistence boundary. Use `SaveChangesAsync(cancellationToken)` in mutating handlers and `AsNoTracking()` plus projection for read queries where appropriate.
- Minimal API endpoint classes belong in `app/src/Web/Endpoints/`; implement `IEndpointGroup.Map` and use the custom `MapGet`, `MapPost`, `MapPut`, `MapPatch`, and `MapDelete` extensions so operation names remain stable for NSwag.
- Do not hand-edit `app/src/Web/ClientApp/src/app/web-api-client.ts` (the NSwag-generated TypeScript client). Change the endpoint/OpenAPI contract and regenerate through `npm run generate-api` or `npm run build`.
- Angular components use the existing NgModule application structure and RxJS subscriptions. TypeScript changes should avoid `any` and `as`; use explicit types and type guards. The existing legacy component has older casts, but do not expand that pattern.
- NUnit tests use `Shouldly` assertions. Functional tests derive from the repository's `TestBase`/`TestApp` harness and use synthetic data.
- Do not weaken or delete assertions to obtain a green test run. Change expected behavior only when the relevant PRD/ADR or explicit requirement supports it.

## Code Review Rules

- Report newly introduced correctness or security defects with a concrete failing scenario and the affected lines; distinguish verified findings from missing evidence.
- Review the actual application against its agreed PRD/ADRs and source. Course examples are requirements only when explicitly selected; course-documentation changes need scoped checks, not an unrelated application build.
- Prioritize authorization, secret handling and streaming/error paths when the change affects them.
- Do not weaken tests to satisfy a finding. State which checks actually ran and review the current PR head.
- For `course-materials/` changes, review only the changed teaching files within the PR scope.
- Meeting chat archives covered by the course chat publication exception in `AGENTS.md` are authorized content: review their wording and formatting, not their existence.
