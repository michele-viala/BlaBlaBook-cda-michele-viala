# Dictionnaire de  Données

## Table 1 : user

|Champs | Type | Spécificités                                   | Description |
|-------|------|------------------------------------------------|-------------|
|id     |Int   |PRIMARY KEY, UNSIGNED, NOT NULL, AUTO_INCREMENT | Identifiant |
|email| VARCHAR(255)|NOT NULL | email de l'utilisateur|
|password |VARCHAR(64) |NOT NULL|Mot de passe de l'utilisateur |
|username|VARCHAR(255)| NOT NULL|Pseudonyme de l'utilisateur|
|role |enum | NOT NULL|Role de l'utilisateur : Il faudra faire un type Rôle en énumération : membre et admin|
|created_at|TIMESTAMP|NOT NULL, DEFAULT CURRENT_TIMESTAMP|Date de création de l'utilisateur|
|updated_at|TIMESTAMP|NOT NULL, DEFAULT CURRENT_TIMESTAMP|Date de mise à jour de l'utilisateur|

## Table 2 : book

|Champs | Type | Spécificités                                   | Description |
|-------|------|------------------------------------------------|-------------|
|id     |Int   |PRIMARY KEY, UNSIGNED, NOT NULL, AUTO_INCREMENT | Identifiant |
|ISBN| VARCHAR(32)| NOT NULL| Numéro international normalisé du livre |
|title | TEXT|NOT NULL|Titre de l'oeuvre |
|publish_date|DATE| |Date de publication du livre|
|publishers |VARCHAR(100)||Edition du livre|
|description|TEXT ||Résumé du livre|
|number_of_pages | INT| |Nombre de page du livre|
|cover_url| INT||Numéro du lien ver la couverture|
|created_at|TIMESTAMP|NOT NULL, DEFAULT CURRENT_TIMESTAMP|Date de création de l'utilisateur|
|updated_at|TIMESTAMP|NOT NULL, DEFAULT CURRENT_TIMESTAMP|Date de mise à jour de l'utilisateur|

## Table 3 : Author

|Champs | Type | Spécificités                                   | Description |
|-------|------|------------------------------------------------|-------------|
|id     |Int   |PRIMARY KEY, UNSIGNED, NOT NULL, AUTO_INCREMENT | Identifiant |
|firstname |VARCHAR(50)||Prénom de l'utilisateur|
|lastname|VARCHAR(50) ||Nom de famille de l'utilisateur|
|created_at|TIMESTAMP|NOT NULL, DEFAULT CURRENT_TIMESTAMP|Date de création de l'utilisateur|
|updated_at|TIMESTAMP|NOT NULL, DEFAULT CURRENT_TIMESTAMP|Date de mise à jour de l'utilisateur|

## Table 4 : theme

|Champs | Type | Spécificités                                   | Description |
|-------|------|------------------------------------------------|-------------|
|id     |Int   |PRIMARY KEY, UNSIGNED, NOT NULL, AUTO_INCREMENT | Identifiant |
|name |Text||Theme des livres|
|created_at|TIMESTAMP|NOT NULL, DEFAULT CURRENT_TIMESTAMP|Date de création de l'utilisateur|
|updated_at|TIMESTAMP|NOT NULL, DEFAULT CURRENT_TIMESTAMP|Date de mise à jour de l'utilisateur|


## Table 5 : publisher

|Champs | Type | Spécificités                                   | Description |
|-------|------|------------------------------------------------|-------------|
|id     |Int   |PRIMARY KEY, UNSIGNED, NOT NULL, AUTO_INCREMENT | Identifiant |
|name |Text||Nom de l'éditeur|
|created_at|TIMESTAMP|NOT NULL, DEFAULT CURRENT_TIMESTAMP|Date de création de l'utilisateur|
|updated_at|TIMESTAMP|NOT NULL, DEFAULT CURRENT_TIMESTAMP|Date de mise à jour de l'utilisateur|


## Table 6 : users_has books

|Champs | Type | Spécificités                                   | Description |
|-------|------|------------------------------------------------|-------------|
|book |ENTITY |PRIMARY KEY NOT NULL| Identifiant du livre|
|user| ENTITY|PRIMARY KEY NOT NULL|Identifiant de l'utilisateur|
|note|Int||Note que l'utilisateur à attribuer au livre|
|comment|Text||Commentaire que l'utilisateur à fait sur le livre|
|tag|enum||Avancé de lecture du livre. Il faudra faire un type tag en enumération : lu, en cours ou à lire|
|created_at|TIMESTAMP|NOT NULL, DEFAULT CURRENT_TIMESTAMP|Date de création de l'utilisateur|
|updated_at|TIMESTAMP|NOT NULL, DEFAULT CURRENT_TIMESTAMP|Date de mise à jour de l'utilisateur|

## Table 7 : book_has_theme

|Champs | Type | Spécificités                                   | Description |
|-------|------|------------------------------------------------|-------------|
|book |ENTITY |PRIMARY KEY NOT NULL| Identifiant du livre|
|theme| ENTITY|PRIMARY KEY NOT NULL|Identifiant de la catégorie|
|created_at|TIMESTAMP|NOT NULL, DEFAULT CURRENT_TIMESTAMP|Date de création de l'utilisateur|
|updated_at|TIMESTAMP|NOT NULL, DEFAULT CURRENT_TIMESTAMP|Date de mise à jour de l'utilisateur|

## Table 8 : publish_book

|Champs | Type | Spécificités                                   | Description |
|-------|------|------------------------------------------------|-------------|
|book |ENTITY |PRIMARY KEY NOT NULL| Identifiant du livre|
|publisher| ENTITY|PRIMARY KEY NOT NULL|Identifiant de l'éditeur|
|created_at|TIMESTAMP|NOT NULL, DEFAULT CURRENT_TIMESTAMP|Date de création de l'utilisateur|
|updated_at|TIMESTAMP|NOT NULL, DEFAULT CURRENT_TIMESTAMP|Date de mise à jour de l'utilisateur|

## Table 9 : author_write_book

|Champs | Type | Spécificités                                   | Description |
|-------|------|------------------------------------------------|-------------|
|book |ENTITY |PRIMARY KEY NOT NULL| Identifiant du livre|
|author| ENTITY|PRIMARY KEY NOT NULL|Identifiant de l'éditeur|
|created_at|TIMESTAMP|NOT NULL, DEFAULT CURRENT_TIMESTAMP|Date de création de l'utilisateur|
|updated_at|TIMESTAMP|NOT NULL, DEFAULT CURRENT_TIMESTAMP|Date de mise à jour de l'utilisateur|
