### Starting the PostgreSQL server

1. Ensure that the PostgreSQL server is running locally when working with the DB. This can be done using:

```
LC_ALL="en_US.UTF-8" /opt/homebrew/opt/postgresql@19/bin/postgres -D /opt/homebrew/var/postgresql@19
``` to spool up the server locally, or 

```
brew services start postgresql@19
``` to launch PostgreSQL on login.

