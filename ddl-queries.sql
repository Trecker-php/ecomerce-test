CREATE TABLE IF NOT EXISTS "user"
(
    user_id integer NOT NULL DEFAULT nextval('user_user_id_seq'::regclass),
    first_name character varying(40) COLLATE pg_catalog."default" NOT NULL,
    last_name character varying(40) COLLATE pg_catalog."default" NOT NULL,
    email character varying(255) COLLATE pg_catalog."default" NOT NULL,
    telephone character varying(20) COLLATE pg_catalog."default" NOT NULL,
    password character varying(255) COLLATE pg_catalog."default" NOT NULL,
    role character varying(50) COLLATE pg_catalog."default" DEFAULT 'user'::character varying,
    is_active boolean DEFAULT true,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    CONSTRAINT user_pkey PRIMARY KEY (user_id),
    CONSTRAINT user_email_key UNIQUE (email),
    CONSTRAINT user_telephone_key UNIQUE (telephone)
)


CREATE TABLE IF NOT EXISTS "verification_code"
(
    code_id integer NOT NULL DEFAULT nextval('verification_code_code_id_seq'::regclass),
    email character varying(255) COLLATE pg_catalog."default" NOT NULL,
    code character varying(7) COLLATE pg_catalog."default" NOT NULL,
    CONSTRAINT verification_code_pkey PRIMARY KEY (code_id)
)

CREATE TABLE IF NOT EXISTS "address" (
    address_id SERIAL PRIMARY KEY,
    street VARCHAR(50) NOT NULL,
    number_street VARCHAR(50) NOT NULL,
    neighborhood VARCHAR(255) NOT NULL,
    zip_code VARCHAR(5) NOT NULL,
	city VARCHAR(50) NOT NULL,
	state VARCHAR(50) NOT NULL,
 	user_id INT NOT NULL,
	FOREIGN KEY (user_id) REFERENCES "user"(user_id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE  IF NOT EXISTS "sessions" (
    session_id SERIAL PRIMARY KEY, 
    user_id INT REFERENCES "user"(user_id) ON DELETE CASCADE,  
    session_token TEXT UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),  
    expires_at TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS stores (
	store_id SERIAL PRIMARY KEY,
	name_store VARCHAR(150) NOT NULL,
	internal_reference CHAR NOT NULL,
	slug_store VARCHAR(150) NOT NULL,
	created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);


CREATE TABLE IF NOT EXISTS departaments (
	departament_id SERIAL PRIMARY KEY,
	name_departament VARCHAR(150) NOT NULL,
	email VARCHAR(255) NOT NULL,
	slug_departament VARCHAR(150) NOT NULL,
	created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reports (
	report_id SERIAL PRIMARY KEY,
	name_store VARCHAR(120) NOT NULL,
	name_departament VARCHAR(120) NOT NULL,
	email_departament VARCHAR(255) NOT NULL,
	user_name VARCHAR(255) NOT NULL,
	user_phone VARCHAR(10) NOT NULL,
	user_email VARCHAR(255) NOT NULL,
	report_title VARCHAR(120) NOT NULL,
	report_message TEXT NOT NULL,
	created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);


ALTER TABLE "verification_code" RENAME TO "res_partner_verification_code_web";
ALTER TABLE "user" RENAME TO "res_partner_web";
ALTER TABLE "address" RENAME TO "res_partner_address_web";
ALTER TABLE "sessions" RENAME TO "res_partner_session_web";
ALTER TABLE "stores" RENAME TO "res_warehouse_web";
ALTER TABLE "departaments" RENAME TO "res_departaments_web";
ALTER TABLE "reports" RENAME TO "res_reports_web";

CREATE TABLE sale_order_line_web (
	product_id SERIAL PRIMARY KEY,
	category VARCHAR(150) NOT NULL,
	quantity INT NOT NULL,
	quantity_done NOT NULL,
);

CREATE TABLE sale_order_web (
	order_id SERIAL PRIMARY KEY,
	folio_sequence VARCHAR(120) UNIQUE NOT NULL,
	folio_web INT UNIQUE NOT NULL,
	warehouse_id REFERENCES "res_warehouse_web"(store_id) ON DELETE CASCADE,
	partner_id REFERENCES "res_partner_web"(user_id) ON DELETE CASCADE,
	product_id REFERENCES "sale_order_line_web"(product_id) ON DELETE CASCADE,
	date TIMESTAMPTZ NOT NULL,
	status BOOLEAN NOT NULL
);

CREATE TYPE type_user_enum AS ENUM('user', 'admin', 'officer', 'support');

ALTER TABLE "res_partner_web" 
ALTER COLUMN "role" TYPE "type_user_enum"
USING "role"::"type_user_enum";

ALTER TABLE "res_partner_web"
ALTER COLUMN "role" SET DEFAULT 'user';

CREATE TABLE IF NOT EXISTS stock_warehouse_web (
	stock_warehouse_id SERIAL PRIMARY KEY,
	name VARCHAR(150) NOT NULL,
	internal_reference VARCHAR(4) NOT NULL,
	odoo_id INT UNIQUE,
	created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS stock_location_web (
	stock_location_id SERIAL PRIMARY KEY,
	name VARCHAR(150) NOT NULL,
	odoo_id INT UNIQUE NOT NULL,
	stock_warehouse_id INT NOT NULL REFERENCES "stock_warehouse_web"(stock_warehouse_id) ON DELETE CASCADE,
	created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS product_product_web (
	product_id SERIAL PRIMARY KEY,
	short_description VARCHAR(255) NOT NULL,
	description TEXT NOT NULL,
	odoo_product_id INT NOT NULL,
	status_product_promotions BOOLEAN NOT NULL,
	product_performance VARCHAR(200),
	product_durability VARCHAR(40),
	category_id INT NOT NULL,
	is_active BOOLEAN NOT NULL,
	price DECIMAL(10,4) NOT NULL,
	internal_code VARCHAR(30) NOT NULL,
	images TEXT NOT NULL,
	unit_measurement VARCHAR(10) NOT NULL
);
