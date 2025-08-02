CREATE TYPE type_user_enum AS ENUM('user', 'admin', 'officer', 'support');


CREATE TABLE IF NOT EXISTS "res_partner_web"(
	res_partner_id SERIAL PRIMARY KEY,
	name VARCHAR(200) NOT NULL,
	vat VARCHAR(13) UNIQUE,
	role type_user_enum NOT NULL DEFAULT('user'),
	category_id INT UNIQUE,
	street_name VARCHAR(255),
	street_number INT,
	street_number_2 INT,
	zip INT,
	phone VARCHAR(18) NOT NULL,
	mobile VARCHAR(18) NOT NULL,
	email VARCHAR(255) UNIQUE NOT NULL,
	username VARCHAR(50) UNIQUE NOT NULL,
	password VARCHAR(255) NOT NULL,
	odoo_partner_id INT UNIQUE,
	cfdi_usage VARCHAR(255),
	l10n_mx_edi_fiscal_regime VARCHAR(255),
	is_active BOOLEAN DEFAULT(TRUE),
	created_at TIMESTAMP DEFAULT NOW(),
	updated_at TIMESTAMP DEFAULT NOW()
);

ALTER TABLE "res_partner_web" 
ALTER COLUMN "role" TYPE "type_user_enum"
USING "role"::"type_user_enum";

ALTER TABLE "res_partner_web"
ALTER COLUMN "role" SET DEFAULT 'user';

CREATE TABLE "res_partner_session_web" (
    session_id SERIAL PRIMARY KEY, 
    res_partner_id INT REFERENCES "res_partner_web"(res_partner_id) ON DELETE CASCADE,  
    session_token TEXT UNIQUE NOT NULL,
	odoo_token TEXT UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),  
    expires_at TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS "res_partner_verification_code_web"
(
    code_id SERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    code VARCHAR(7) NOT NULL
);


CREATE TABLE IF NOT EXISTS "res_partner_address_web" (
    res_partner_address_web_id SERIAL PRIMARY KEY,
	name VARCHAR(255) NOT NULL,
    street VARCHAR(50) NOT NULL,
    number_street VARCHAR(50) NOT NULL,
    neighborhood VARCHAR(255) NOT NULL,
    zip_code VARCHAR(5) NOT NULL,
	city VARCHAR(50) NOT NULL,
	state VARCHAR(50) NOT NULL,
 	res_partner_id INT NOT NULL,
	FOREIGN KEY (res_partner_id) REFERENCES "res_partner_web"(res_partner_id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS product_product_web (
	product_id SERIAL PRIMARY KEY,
	name VARCHAR(255),
	default_code VARCHAR(255),
	list_price NUMERIC,
	uom_id INT,
	categ_id INT,
	odoo_product_id INT,
	barcode VARCHAR(64);
	img TEXT[],
	description TEXT,
	discount integer,
	title varchar(100),
	created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS product_category_web (
	categ_id SERIAL PRIMARY KEY,
	odoo_category_id INT,
	name VARCHAR(255),
	diplay_name VARCHAR(255),
	complete_name VARCHAR(255),
	odoo_parent_id INT,
	parent_path VARCHAR(255),
	description VARCHAR(255),
	created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO product_category_web (odoo_category_id, name, diplay_name, complete_name, odoo_parent_id, parent_path, description)
VALUES 
	(970, 'TODOS',     'TODOS',    'TODOS'                                    , NULL, '970/',                ''),
	(971, 'ITP',       'ITP',      'TODOS / ITP'                              , 970,  '970/971/',            ''),
	( 14, 'ACUARIO',   'ACUARIO',  'TODOS / ITP / ACUARIO'                    , 971,  '970/971/14/',         ''),
	(972, 'VINILICA',  'VINILICA', 'TODOS / ITP / ACUARIO / VINILICA'         , 14,   '970/971/14/972/',     ''),
	(973, 'MASTER',    'MASTER',   'TODOS / ITP / ACUARIO / VINILICA / MASTER', 972,  '970/971/14/972/973/', '');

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

ALTER TABLE product_product_web
ADD COLUMN img TEXT[],
ADD COLUMN description TEXT,
ADD COLUMN discount integer,
ADD COLUMN title varchar(100);

CREATE TABLE IF NOT EXISTS sale_order_web (
	sale_order_web_id SERIAL PRIMARY KEY,
	partner_web_id INT,
	partner_invoice_web_id INT,
	partner_shipping_web_id INT,
	number_oc VARCHAR(255),
	customer_due_amt NUMERIC(10, 2),
	warehouse_web_id INT,
	location_web_id INT,
	total_receivable INT,
	status VARCHAR(255), # draft, sale, cancel
	folio_ecommerce TEXT,
	folio_odoo TEXT,
	sale_odoo_id INT,
	date TIMESTAMPTZ DEFAULT NOW(),
	date_order TIMESTAMPTZ
);


CREATE TABLE IF NOT EXISTS sale_order_line_web (
	sale_order_line_id SERIAL PRIMARY KEY,
	product_odoo_id INT,
	name VARCHAR(255),
	product_uom_qty NUMERIC(10, 2),
	product_uom_id INT,
	price_unit NUMERIC(10, 2),
	purchase_price NUMERIC(10, 2),
	tax_id INT,
	quantity_currently NUMERIC(10, 2),
	discount NUMERIC(10, 2),
	product_promotion_id INT,
	combo_promotion_lne_id INT,
	sale_order_web_id INT,
	FOREIGN KEY (sale_order_web_id) REFERENCES "sale_order_web"(sale_order_web_id)
);

ALTER TABLE product_product_web RENAME COLUMN odoo_id TO odoo_product_id;
ALTER TABLE res_partner_web RENAME COLUMN odoo_id TO odoo_partner_id;


ALTER TABLE product_product_web
ADD COLUMN img TEXT[],
ADD COLUMN description TEXT,
ADD COLUMN discount integer,
ADD COLUMN title varchar(100);
/* al parecer ESTO FALTA si queremos recuperar productos para el FRONT --jose */
ALTER TABLE product_product_web ADD COLUMN barcode VARCHAR(64);

/* Al loggear pide estos campos pero no existen en res_partner_web --Julian */
ALTER TABLE res_partner_web ADD COLUMN first_name VARCHAR(64);
ALTER TABLE res_partner_web ADD COLUMN last_name VARCHAR(64);
/* Campo para almacenar tipo de entrega del pedido --Julian */
ALTER TABLE sale_order_web ADD COLUMN delivery_type TEXT CHECK (delivery_type IN ('delivery', 'pickup'));
/* Campo name para que el usuario identifique si direccion --Julian */
ALTER TABLE res_partner_address_web ADD COLUMN name VARCHAR(64);

/* Columnas para Info de producto */
ALTER TABLE product_product_web
ADD COLUMN use text,
ADD COLUMN prep text,
ADD COLUMN apli text;

/*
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
*/