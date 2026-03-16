export const POSTGRES_QUICKSTART_TEMPLATE = `CREATE DATABASE {{databaseName}};
REVOKE ALL ON DATABASE {{databaseName}} FROM public;

CREATE ROLE {{databaseName}}_admin_role;
CREATE ROLE {{databaseName}}_maintenance_role;
CREATE ROLE {{databaseName}}_ro_role;
CREATE ROLE {{databaseName}}_rw_role;
-- No migrate role created. Migrate user will assume the role of object owner ({{databaseName}}_admin) to make structural changes during migrations.
-- In doing so, changes made during migrations will stay under the ownership of ({{databaseName}}_admin)

CREATE USER {{databaseName}}_admin          PASSWORD 'admin'        LOGIN ROLE {{databaseName}}_admin_role;
CREATE USER {{databaseName}}_maintenance    PASSWORD 'maintenance'  LOGIN ROLE {{databaseName}}_maintenance_role;
CREATE USER {{databaseName}}_migrate        PASSWORD 'migrate'      LOGIN ROLE {{databaseName}}_admin; 			-- This is intentionally the user, rather than the role
CREATE USER {{databaseName}}_ro             PASSWORD 'ro'           LOGIN ROLE {{databaseName}}_ro_role;
CREATE USER {{databaseName}}_rw             PASSWORD 'rw'           LOGIN ROLE {{databaseName}}_rw_role;


ALTER DATABASE {{databaseName}} OWNER TO {{databaseName}}_admin;
GRANT CONNECT ON DATABASE
    {{databaseName}}
TO
      {{databaseName}}_migrate
    , {{databaseName}}_maintanence
    , {{databaseName}}_ro
    , {{databaseName}}_rw
;

ALTER ROLE {{databaseName}}_maintenance_role SET search_path TO {{schemaName}};
ALTER ROLE {{databaseName}}_ro_role          SET search_path TO {{schemaName}};
ALTER ROLE {{databaseName}}_rw_role          SET search_path TO {{schemaName}};
ALTER ROLE {{databaseName}}_migrate          SET search_path TO {{schemaName}};
`

export const ADMIN_USER_QUICKSTART_TEMPLATE = `
/**
    Run as {{databaseName}}_admin, connected to a database named {{databaseName}}:
*/

CREATE SCHEMA IF NOT EXISTS {{schemaName}};
SET search_path TO {{schemaName}};
-- CREATE EXTENSION IF NOT EXISTS pgcrypto;
-- This will be in common schema, not here
DROP SCHEMA IF EXISTS public;

GRANT USAGE ON SCHEMA
    {{schemaName}}
TO
      {{databaseName}}_maintenance_role
-- , {{databaseName}}_migrate
    , {{databaseName}}_ro_role
    , {{databaseName}}_rw_role
;

-- Ability to read
ALTER DEFAULT PRIVILEGES IN SCHEMA
    {{schemaName}}
GRANT
      SELECT
ON TABLES TO
      {{databaseName}}_maintenance_role
    , {{databaseName}}_ro_role
    , {{databaseName}}_rw_role
;


-- Ability to add and modify
ALTER DEFAULT PRIVILEGES IN SCHEMA
    {{schemaName}}
GRANT
      INSERT
    , UPDATE
ON TABLES TO
      {{databaseName}}_maintenance_role
    , {{databaseName}}_rw_role
;


-- Ability to DELETE and TRUNCATE
ALTER DEFAULT PRIVILEGES IN SCHEMA
    {{schemaName}}
GRANT
      DELETE
    , TRUNCATE
ON TABLES TO
      {{databaseName}}_maintenance_role
;


ALTER DEFAULT PRIVILEGES IN SCHEMA {{schemaName}} GRANT ALL PRIVILEGES ON SEQUENCES TO
	  {{databaseName}}_maintenance_role
	, {{databaseName}}_rw_role
;
`
