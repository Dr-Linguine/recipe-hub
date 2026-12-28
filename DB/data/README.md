# Local MariaDB data

`mariadb/` is the example bind-mount location for MariaDB data.

In `DB/docker-compose.yml`, use:

```yaml
volumes:
  - ./data/mariadb:/var/lib/mysql
```

Do not commit the contents of `mariadb/`. The directory contains MariaDB system files and database records. Docker creates the runtime files inside it after the container starts.

To switch an existing Docker named-volume setup to this bind mount:

1. Back up or migrate the existing database data first.
2. Stop and remove containers with `docker compose down` (without `-v`).
3. Change the MariaDB volume mount to `./data/mariadb:/var/lib/mysql`.
4. Start MariaDB with `docker compose up -d`.

A bind mount does not preserve Docker named-volume metadata, and removing the folder or its contents deletes the database.
