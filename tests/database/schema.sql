-- Table: public.users

-- DROP TABLE IF EXISTS public.users;

CREATE TABLE IF NOT EXISTS public.users
(
    id serial NOT NULL,
    email character varying(255) COLLATE pg_catalog."default" NOT NULL,
    password text COLLATE pg_catalog."default",
    created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status character varying(10) COLLATE pg_catalog."default" NOT NULL DEFAULT 'aktiv'::character varying,
    active_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    first_name character varying(100) COLLATE pg_catalog."default",
    last_name character varying(100) COLLATE pg_catalog."default",
    CONSTRAINT users_pkey PRIMARY KEY (id),
    CONSTRAINT users_email_key UNIQUE (email),
    CONSTRAINT users_status_check CHECK (status::text = ANY (ARRAY['aktiv'::character varying::text, 'inaktiv'::character varying::text]))
)

TABLESPACE pg_default;