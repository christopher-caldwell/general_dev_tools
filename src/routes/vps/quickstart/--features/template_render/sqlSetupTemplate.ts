export const POSTGRES_QUICKSTART_TEMPLATE = `CREATE DATABASE {{databaseName}};
REVOKE ALL ON DATABASE {{databaseName}} FROM public;

CREATE ROLE {{databaseName}}_admin PASSWORD 'admin' LOGIN;
CREATE ROLE {{databaseName}}_migrate PASSWORD 'migrate' LOGIN;
CREATE ROLE {{databaseName}}_rw PASSWORD 'rw'	LOGIN;
CREATE ROLE {{databaseName}}_ro PASSWORD 'ro'	LOGIN;

ALTER DATABASE {{databaseName}} OWNER TO {{databaseName}}_admin;
GRANT CONNECT ON DATABASE 
	{{databaseName}} 
TO 
	  {{databaseName}}_migrate
	, {{databaseName}}_rw
	, {{databaseName}}_ro
;








ALTER ROLE {{databaseName}}_migrate SET search_path TO {{schemaName}};
ALTER ROLE {{databaseName}}_ro SET search_path TO {{schemaName}};
ALTER ROLE {{databaseName}}_rw SET search_path TO {{schemaName}};
`

export const ADMIN_USER_QUICKSTART_TEMPLATE = `
/** 
	Run as {{databaseName}}_admin, connected to {{databaseName}} database:
*/

CREATE SCHEMA IF NOT EXISTS {{schemaName}};
SET search_path TO {{schemaName}};
CREATE EXTENSION IF NOT EXISTS pgcrypto;
DROP SCHEMA public;

GRANT USAGE ON SCHEMA 
    {{schemaName}} 
TO 
	  {{databaseName}}_migrate
	, {{databaseName}}_rw 
	, {{databaseName}}_ro
;

GRANT USAGE ON SCHEMA 
    {{schemaName}} 
TO 
      {{databaseName}}_migrate
    , {{databaseName}}_rw
    , {{databaseName}}_ro
;

ALTER DEFAULT PRIVILEGES FOR ROLE 
    {{databaseName}}_admin 
IN SCHEMA 
    {{schemaName}}
GRANT 
      SELECT
    , INSERT
    , UPDATE
    , DELETE
    , TRUNCATE
    , REFERENCES
    , TRIGGER
ON TABLES TO 
    {{databaseName}}_migrate
;

ALTER DEFAULT PRIVILEGES FOR ROLE 
    {{databaseName}}_admin 
IN SCHEMA 
    {{schemaName}} 
GRANT 
      SELECT
    , INSERT
    , UPDATE
    , DELETE
ON TABLES TO 
    {{databaseName}}_rw
;

ALTER DEFAULT PRIVILEGES FOR ROLE {{databaseName}}_admin IN SCHEMA {{schemaName}} 
GRANT SELECT ON TABLES TO {{databaseName}}_ro;

ALTER DEFAULT PRIVILEGES FOR ROLE {{databaseName}}_admin IN SCHEMA {{schemaName}} 
GRANT USAGE, SELECT ON SEQUENCES TO {{databaseName}}_migrate;

ALTER DEFAULT PRIVILEGES FOR ROLE {{databaseName}}_admin IN SCHEMA {{schemaName}} 
GRANT USAGE, SELECT ON SEQUENCES TO {{databaseName}}_rw;

ALTER DEFAULT PRIVILEGES FOR ROLE {{databaseName}}_admin IN SCHEMA {{schemaName}} 
GRANT SELECT ON SEQUENCES TO {{databaseName}}_ro;
`