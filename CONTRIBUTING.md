# Contributing

Contributions are always welcome, no matter how large or small!

We want this community to be friendly and respectful to each other. Please follow it in all your interactions with the project. Before contributing, please read the [code of conduct](./CODE_OF_CONDUCT.md).

## Development workflow

This project is a monorepo managed with [Bun workspaces](https://bun.sh/docs/install/workspaces):

| Path                | What it is                                                   |
| ------------------- | ------------------------------------------------------------ |
| `packages/morphlet` | The library published to npm: TypeScript, iOS, Android, C++. |
| `apps/example`      | Expo app for trying out changes to the library.              |
| `apps/web`          | Documentation website, a Cloudflare Worker.                  |
| `scripts`           | Helper scripts shared by the workspaces.                     |

You need [Bun](https://bun.sh) and the [Node.js](https://nodejs.org/) version in [`.nvmrc`](./.nvmrc). Install everything from the root directory:

```sh
bun install
```

### Scripts

Run these from the root directory:

| Command                   | What it does                                                    |
| ------------------------- | --------------------------------------------------------------- |
| `bun ios` / `bun android` | Build and run the example app.                                  |
| `bun dev:example`         | Start Metro for an example app that is already installed.       |
| `bun dev:web`             | Start the website locally.                                      |
| `bun run build`           | Build the library and the website.                              |
| `bun typecheck`           | Type-check every workspace.                                     |
| `bun lint`                | Lint every workspace.                                           |
| `bun format`              | Fix lint and formatting problems.                               |
| `bun run test`            | Run all tests. `bun test:watch` watches the library's.          |
| `bun run check`           | Lint, type-check, test and build. Run it before a pull request. |
| `bun clean`               | Remove build output.                                            |
| `bun reset`               | Remove build output and `node_modules`, then reinstall.         |
| `bun deploy:web`          | Deploy the website to Cloudflare.                               |

> Use `bun run` for `build`, `test` and `check`. Without `run`, those names start Bun's own commands.

To run any other script in one workspace, use `bun lib <script>`, `bun example <script>` or `bun web <script>`, for example `bun example generate:native --clean`.

### Working on the library

The example app uses the library's source directly. JavaScript changes show up without a rebuild, but native changes need the example app to be rebuilt.

`bun ios` and `bun android` generate the native projects in `apps/example/ios` and `apps/example/android`, which are not committed. To edit native code in an IDE:

- **iOS:** open the `.xcworkspace` in `apps/example/ios` with Xcode and find the source files at `Pods > Development Pods > Morphlet`.
- **Android:** open `apps/example/android` in Android Studio and find the source files at `morphlet` under `Android`.

Remember to add tests for your change if possible.

### Working on the website

The website in `apps/web` renders its pages in the Worker with Hono JSX. The recordings in `src/media` are encoded from `frame-previews`, `previews` and `hero-previews` at the root. After changing one, encode it again with its number, for example `node scripts/media.mjs 04` from `apps/web`, or `overview` for the one on the Overview page. This needs [ffmpeg](https://ffmpeg.org) with AV1 and H.264 support.

### Commit message convention

We follow the [conventional commits specification](https://www.conventionalcommits.org/en) for our commit messages:

- `fix`: bug fixes, e.g. fix crash due to deprecated method.
- `feat`: new features, e.g. add new method to the module.
- `refactor`: code refactor, e.g. migrate from class components to hooks.
- `docs`: changes into documentation, e.g. add usage example for the module.
- `test`: adding or updating tests, e.g. add integration tests using detox.
- `chore`: tooling changes, e.g. change CI config.

Our pre-commit hooks verify that your commit message matches this format when committing.

### Publishing to npm

We use [release-it](https://github.com/release-it/release-it) to bump the version, create the tag and GitHub release, and publish `packages/morphlet`:

```sh
bun release:dry # preview
bun release
```

Commits that only touch `apps/` are left out of the changelog and the version bump. The root `README.md` and `LICENSE` are copied into the package when it is packed.

### Sending a pull request

> **Working on your first pull request?** You can learn how from this _free_ series: [How to Contribute to an Open Source Project on GitHub](https://app.egghead.io/playlists/how-to-contribute-to-an-open-source-project-on-github).

When you're sending a pull request:

- Prefer small pull requests focused on one change.
- Verify that linters and tests are passing.
- Review the documentation to make sure it looks good.
- Follow the pull request template when opening a pull request.
- For pull requests that change the API or implementation, discuss with maintainers first by opening an issue.
