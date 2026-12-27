# MariaDB for Recipe Hub

This folder contains a local MariaDB 11.4 container definition, server configuration, and an initial schema. The Express API is not connected to this database yet; its data remains in memory until database access and migrations are implemented.

## Start locally

1. Export `MARIA_DB_PASSWORD` in `~/.zshrc`, then reload it with `source ~/.zshrc`. `DB/.env` maps that exported value to both MariaDB passwords.
2. From this folder, run `docker compose up -d`. On the first start, MariaDB initializes its data volume and runs `init/001_schema.sql` to create the tables.
3. Check startup with `docker compose ps`; MariaDB should become healthy.
4. Stop it with `docker compose down`. The named `mariadb_data` volume preserves data between starts.

To reset the local database and delete its data, run `docker compose down -v` from this folder.

The database listens on `127.0.0.1` at the host port set by `MARIADB_PORT` (3306 by default). Keep your shell password private. Initialization SQL belongs in `init/` and is executed only the first time the data volume is created. For schema changes after initial setup, use versioned migrations rather than relying on init scripts; existing volumes do not rerun them.
