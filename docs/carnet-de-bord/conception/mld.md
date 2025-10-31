# MLD - Modèle Logique de données

```
user (
    id          #Pk
    email
    password
    username
    fistname
    lastname
    role
)

book (
    id          #PK
    ISBN
    title
    publish_date
    description
    number_of_pages
    cover_id (fourni par la bdd : ce n'est pas dans une de nos tables)
    publisher_id
)
author (
    id          #PK
    firstname
    lastname
)

publisher (
    id          #PK
    name
)

theme(
    id          #PK
    name
)

user_has_book (
    book_id     #FK ->book.id       #PCK
    user_id     #FK ->user.id       #PCK
    status?
    note?
    comment?
)

book_has_theme (
    book_id     #FK ->book.id       #PCK
    theme_id  #FK ->theme.id    #PCK
)

author_write_book (
    author_id #FK -> author.id   #PCK
    book_id #FK -> books.id             #PCK
)

```