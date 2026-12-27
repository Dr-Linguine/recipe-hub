-- Core MariaDB schema for independent recipes, authors, and cookbook collections.
-- The Docker image runs this script when it initializes an empty data volume.

CREATE TABLE IF NOT EXISTS cookbooks (
  id VARCHAR(64) NOT NULL,
  name VARCHAR(100) NOT NULL,
  description VARCHAR(500) NOT NULL DEFAULT '',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_cookbooks_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS recipes (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  title VARCHAR(160) NOT NULL,
  category VARCHAR(40) NOT NULL,
  minutes SMALLINT UNSIGNED NOT NULL,
  description VARCHAR(1000) NOT NULL,
  art VARCHAR(40) NOT NULL,
  symbol VARCHAR(32) NOT NULL,
  author_name VARCHAR(120) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_recipes_category (category),
  CONSTRAINT chk_recipes_minutes_positive CHECK (minutes > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Cookbook membership is many-to-many; recipes exist independently of cookbooks.
CREATE TABLE IF NOT EXISTS cookbook_recipes (
  cookbook_id VARCHAR(64) NOT NULL,
  recipe_id BIGINT UNSIGNED NOT NULL,
  added_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (cookbook_id, recipe_id),
  KEY idx_cookbook_recipes_recipe (recipe_id),
  CONSTRAINT fk_cookbook_recipes_cookbook
    FOREIGN KEY (cookbook_id) REFERENCES cookbooks (id)
    ON DELETE CASCADE,
  CONSTRAINT fk_cookbook_recipes_recipe
    FOREIGN KEY (recipe_id) REFERENCES recipes (id)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS recipe_ingredients (
  recipe_id BIGINT UNSIGNED NOT NULL,
  position SMALLINT UNSIGNED NOT NULL,
  ingredient VARCHAR(500) NOT NULL,
  PRIMARY KEY (recipe_id, position),
  CONSTRAINT fk_recipe_ingredients_recipe
    FOREIGN KEY (recipe_id) REFERENCES recipes (id)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS recipe_steps (
  recipe_id BIGINT UNSIGNED NOT NULL,
  position SMALLINT UNSIGNED NOT NULL,
  instruction VARCHAR(1000) NOT NULL,
  PRIMARY KEY (recipe_id, position),
  CONSTRAINT fk_recipe_steps_recipe
    FOREIGN KEY (recipe_id) REFERENCES recipes (id)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
