# MariaDB initialization scripts

`001_schema.sql` creates the initial Recipe Hub schema. Additional idempotent `.sql` or executable `.sh` initialization files can be placed here. The official MariaDB image runs these files only when it initializes an empty data directory; changing a script later does not rerun it against the existing volume.

The schema includes:

- `cookbooks` — cookbook metadata.
- `recipes` — independent recipe records with an optional `author_name`; a recipe does not belong to a cookbook by itself.
- `cookbook_recipes` — cookbook-to-recipe links. A recipe can be included in one or more cookbooks without duplicating its details. The composite primary key prevents adding the same recipe twice to one cookbook.
- `recipe_ingredients` and `recipe_steps` — ordered ingredient and method entries.

This only creates tables; it does not seed the API's current in-memory sample records. The Express API is not connected to MariaDB yet.
