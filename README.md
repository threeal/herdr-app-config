# Herdr App Configuration

Personal [Herdr](https://herdr.dev) app configuration — settings and key bindings shared across machines.

## Usage

To apply this configuration to an existing `~/.config/herdr-app` directory:

```sh
cd ~/.config/herdr-app
git init
git remote add origin git@github.com:threeal/herdr-app-config.git
git fetch
git checkout -fB main origin/main
```

> The `-fB` flags force the checkout and reset the branch to track `origin/main`, so existing files in the directory are overwritten by the repository contents. Files the app writes on its own stay in place and are ignored by Git.

## License

This project is licensed under the [MIT License](LICENSE).

Copyright © 2026 [Alfi Maulana](https://github.com/threeal)
