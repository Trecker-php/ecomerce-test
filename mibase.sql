--
-- PostgreSQL database dump
--

-- Dumped from database version 16.9 (Ubuntu 16.9-0ubuntu0.24.04.1)
-- Dumped by pg_dump version 16.9 (Ubuntu 16.9-0ubuntu0.24.04.1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: type_user_enum; Type: TYPE; Schema: public; Owner: admin
--

CREATE TYPE public.type_user_enum AS ENUM (
    'user',
    'admin',
    'officer',
    'support'
);


ALTER TYPE public.type_user_enum OWNER TO admin;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: res_departaments_web; Type: TABLE; Schema: public; Owner: admin
--

CREATE TABLE public.res_departaments_web (
    departament_id integer NOT NULL,
    name_departament character varying(150) NOT NULL,
    email character varying(255) NOT NULL,
    slug_departament character varying(150) NOT NULL,
    created_at timestamp without time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


ALTER TABLE public.res_departaments_web OWNER TO admin;

--
-- Name: departaments_departament_id_seq; Type: SEQUENCE; Schema: public; Owner: admin
--

CREATE SEQUENCE public.departaments_departament_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.departaments_departament_id_seq OWNER TO admin;

--
-- Name: departaments_departament_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: admin
--

ALTER SEQUENCE public.departaments_departament_id_seq OWNED BY public.res_departaments_web.departament_id;


--
-- Name: product_category_web; Type: TABLE; Schema: public; Owner: admin
--

CREATE TABLE public.product_category_web (
    categ_id integer NOT NULL,
    odoo_category_id integer,
    name character varying(255),
    diplay_name character varying(255),
    complete_name character varying(255),
    odoo_parent_id integer,
    parent_path character varying(255),
    description character varying(255),
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


ALTER TABLE public.product_category_web OWNER TO admin;

--
-- Name: product_category_web_categ_id_seq; Type: SEQUENCE; Schema: public; Owner: admin
--

CREATE SEQUENCE public.product_category_web_categ_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.product_category_web_categ_id_seq OWNER TO admin;

--
-- Name: product_category_web_categ_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: admin
--

ALTER SEQUENCE public.product_category_web_categ_id_seq OWNED BY public.product_category_web.categ_id;


--
-- Name: product_colors; Type: TABLE; Schema: public; Owner: admin
--

CREATE TABLE public.product_colors (
    id integer NOT NULL,
    hex character varying(60),
    name character varying(60)
);


ALTER TABLE public.product_colors OWNER TO admin;

--
-- Name: product_product_web; Type: TABLE; Schema: public; Owner: admin
--

CREATE TABLE public.product_product_web (
    product_id integer NOT NULL,
    name character varying(255),
    default_code character varying(255),
    list_price numeric,
    uom_id integer,
    categ_id integer,
    odoo_product_id integer,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    img text[],
    description text,
    discount integer,
    title character varying(100),
    barcode character varying(64),
    use text,
    prep text,
    apli text,
    color character varying(10),
    tag character varying(60)
);


ALTER TABLE public.product_product_web OWNER TO admin;

--
-- Name: product_product_web_product_id_seq; Type: SEQUENCE; Schema: public; Owner: admin
--

CREATE SEQUENCE public.product_product_web_product_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.product_product_web_product_id_seq OWNER TO admin;

--
-- Name: product_product_web_product_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: admin
--

ALTER SEQUENCE public.product_product_web_product_id_seq OWNED BY public.product_product_web.product_id;


--
-- Name: res_reports_web; Type: TABLE; Schema: public; Owner: admin
--

CREATE TABLE public.res_reports_web (
    report_id integer NOT NULL,
    name_store character varying(120) NOT NULL,
    name_departament character varying(120) NOT NULL,
    email_departament character varying(255) NOT NULL,
    user_name character varying(255) NOT NULL,
    user_phone character varying(10) NOT NULL,
    user_email character varying(255) NOT NULL,
    report_title character varying(120) NOT NULL,
    report_message text NOT NULL,
    created_at timestamp without time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


ALTER TABLE public.res_reports_web OWNER TO admin;

--
-- Name: reports_report_id_seq; Type: SEQUENCE; Schema: public; Owner: admin
--

CREATE SEQUENCE public.reports_report_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.reports_report_id_seq OWNER TO admin;

--
-- Name: reports_report_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: admin
--

ALTER SEQUENCE public.reports_report_id_seq OWNED BY public.res_reports_web.report_id;


--
-- Name: res_partner_address_web; Type: TABLE; Schema: public; Owner: admin
--

CREATE TABLE public.res_partner_address_web (
    res_partner_address_web_id integer NOT NULL,
    name character varying(255) NOT NULL,
    street character varying(50) NOT NULL,
    number_street character varying(50) NOT NULL,
    neighborhood character varying(255) NOT NULL,
    zip_code character varying(5) NOT NULL,
    city character varying(50) NOT NULL,
    state character varying(50) NOT NULL,
    res_partner_id integer NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


ALTER TABLE public.res_partner_address_web OWNER TO admin;

--
-- Name: res_partner_address_web_res_partner_address_web_id_seq; Type: SEQUENCE; Schema: public; Owner: admin
--

CREATE SEQUENCE public.res_partner_address_web_res_partner_address_web_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.res_partner_address_web_res_partner_address_web_id_seq OWNER TO admin;

--
-- Name: res_partner_address_web_res_partner_address_web_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: admin
--

ALTER SEQUENCE public.res_partner_address_web_res_partner_address_web_id_seq OWNED BY public.res_partner_address_web.res_partner_address_web_id;


--
-- Name: res_partner_session_web; Type: TABLE; Schema: public; Owner: admin
--

CREATE TABLE public.res_partner_session_web (
    session_id integer NOT NULL,
    res_partner_id integer,
    session_token text NOT NULL,
    odoo_token text NOT NULL,
    created_at timestamp without time zone DEFAULT now(),
    expires_at timestamp without time zone NOT NULL
);


ALTER TABLE public.res_partner_session_web OWNER TO admin;

--
-- Name: res_partner_session_web_session_id_seq; Type: SEQUENCE; Schema: public; Owner: admin
--

CREATE SEQUENCE public.res_partner_session_web_session_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.res_partner_session_web_session_id_seq OWNER TO admin;

--
-- Name: res_partner_session_web_session_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: admin
--

ALTER SEQUENCE public.res_partner_session_web_session_id_seq OWNED BY public.res_partner_session_web.session_id;


--
-- Name: res_partner_verification_code_web; Type: TABLE; Schema: public; Owner: admin
--

CREATE TABLE public.res_partner_verification_code_web (
    code_id integer NOT NULL,
    email character varying(255) NOT NULL,
    code character varying(7) NOT NULL
);


ALTER TABLE public.res_partner_verification_code_web OWNER TO admin;

--
-- Name: res_partner_verification_code_web_code_id_seq; Type: SEQUENCE; Schema: public; Owner: admin
--

CREATE SEQUENCE public.res_partner_verification_code_web_code_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.res_partner_verification_code_web_code_id_seq OWNER TO admin;

--
-- Name: res_partner_verification_code_web_code_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: admin
--

ALTER SEQUENCE public.res_partner_verification_code_web_code_id_seq OWNED BY public.res_partner_verification_code_web.code_id;


--
-- Name: res_partner_web; Type: TABLE; Schema: public; Owner: admin
--

CREATE TABLE public.res_partner_web (
    res_partner_id integer NOT NULL,
    name character varying(200) NOT NULL,
    vat character varying(13),
    role public.type_user_enum DEFAULT 'user'::public.type_user_enum NOT NULL,
    category_id integer,
    street_name character varying(255),
    street_number integer,
    street_number_2 integer,
    zip integer,
    phone character varying(18) NOT NULL,
    mobile character varying(18) NOT NULL,
    email character varying(255) NOT NULL,
    username character varying(50) NOT NULL,
    password character varying(255) NOT NULL,
    odoo_partner_id integer,
    cfdi_usage character varying(255),
    l10n_mx_edi_fiscal_regime character varying(255),
    is_active boolean DEFAULT true,
    created_at timestamp without time zone DEFAULT now(),
    updated_at timestamp without time zone DEFAULT now(),
    first_name character varying(64),
    last_name character varying(64)
);


ALTER TABLE public.res_partner_web OWNER TO admin;

--
-- Name: res_partner_web_res_partner_id_seq; Type: SEQUENCE; Schema: public; Owner: admin
--

CREATE SEQUENCE public.res_partner_web_res_partner_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.res_partner_web_res_partner_id_seq OWNER TO admin;

--
-- Name: res_partner_web_res_partner_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: admin
--

ALTER SEQUENCE public.res_partner_web_res_partner_id_seq OWNED BY public.res_partner_web.res_partner_id;


--
-- Name: sale_order_line_web; Type: TABLE; Schema: public; Owner: admin
--

CREATE TABLE public.sale_order_line_web (
    sale_order_line_id integer NOT NULL,
    product_odoo_id integer,
    name character varying(255),
    product_uom_qty numeric(10,2),
    product_uom_id integer,
    price_unit numeric(10,2),
    purchase_price numeric(10,2),
    tax_id integer,
    quantity_currently numeric(10,2),
    discount numeric(10,2),
    product_promotion_id integer,
    combo_promotion_lne_id integer,
    sale_order_web_id integer,
    image text[],
    img text[],
    color character varying(30),
    colorname character varying(30)
);


ALTER TABLE public.sale_order_line_web OWNER TO admin;

--
-- Name: sale_order_line_web_sale_order_line_id_seq; Type: SEQUENCE; Schema: public; Owner: admin
--

CREATE SEQUENCE public.sale_order_line_web_sale_order_line_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.sale_order_line_web_sale_order_line_id_seq OWNER TO admin;

--
-- Name: sale_order_line_web_sale_order_line_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: admin
--

ALTER SEQUENCE public.sale_order_line_web_sale_order_line_id_seq OWNED BY public.sale_order_line_web.sale_order_line_id;


--
-- Name: sale_order_web; Type: TABLE; Schema: public; Owner: admin
--

CREATE TABLE public.sale_order_web (
    sale_order_web_id integer NOT NULL,
    partner_web_id integer,
    partner_invoice_web_id integer,
    partner_shipping_web_id integer,
    number_oc character varying(255),
    customer_due_amt numeric(10,2),
    warehouse_web_id integer,
    location_web_id integer,
    total_receivable integer,
    status character varying(255),
    folio_ecommerce text,
    folio_odoo text,
    sale_odoo_id integer,
    date timestamp with time zone DEFAULT now(),
    date_order timestamp with time zone,
    delivery_type text,
    CONSTRAINT sale_order_web_delivery_type_check CHECK ((delivery_type = ANY (ARRAY['delivery'::text, 'pickup'::text])))
);


ALTER TABLE public.sale_order_web OWNER TO admin;

--
-- Name: sale_order_web_sale_order_web_id_seq; Type: SEQUENCE; Schema: public; Owner: admin
--

CREATE SEQUENCE public.sale_order_web_sale_order_web_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.sale_order_web_sale_order_web_id_seq OWNER TO admin;

--
-- Name: sale_order_web_sale_order_web_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: admin
--

ALTER SEQUENCE public.sale_order_web_sale_order_web_id_seq OWNED BY public.sale_order_web.sale_order_web_id;


--
-- Name: stock_location_web; Type: TABLE; Schema: public; Owner: admin
--

CREATE TABLE public.stock_location_web (
    stock_location_id integer NOT NULL,
    name character varying(150) NOT NULL,
    odoo_id integer NOT NULL,
    stock_warehouse_id integer NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


ALTER TABLE public.stock_location_web OWNER TO admin;

--
-- Name: stock_location_web_stock_location_id_seq; Type: SEQUENCE; Schema: public; Owner: admin
--

CREATE SEQUENCE public.stock_location_web_stock_location_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.stock_location_web_stock_location_id_seq OWNER TO admin;

--
-- Name: stock_location_web_stock_location_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: admin
--

ALTER SEQUENCE public.stock_location_web_stock_location_id_seq OWNED BY public.stock_location_web.stock_location_id;


--
-- Name: stock_warehouse_web; Type: TABLE; Schema: public; Owner: admin
--

CREATE TABLE public.stock_warehouse_web (
    stock_warehouse_id integer NOT NULL,
    name character varying(150) NOT NULL,
    internal_reference character varying(4) NOT NULL,
    odoo_id integer,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    lat numeric,
    lng numeric,
    description character varying(90),
    img text[]
);


ALTER TABLE public.stock_warehouse_web OWNER TO admin;

--
-- Name: stock_warehouse_web_stock_warehouse_id_seq; Type: SEQUENCE; Schema: public; Owner: admin
--

CREATE SEQUENCE public.stock_warehouse_web_stock_warehouse_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.stock_warehouse_web_stock_warehouse_id_seq OWNER TO admin;

--
-- Name: stock_warehouse_web_stock_warehouse_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: admin
--

ALTER SEQUENCE public.stock_warehouse_web_stock_warehouse_id_seq OWNED BY public.stock_warehouse_web.stock_warehouse_id;


--
-- Name: product_category_web categ_id; Type: DEFAULT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.product_category_web ALTER COLUMN categ_id SET DEFAULT nextval('public.product_category_web_categ_id_seq'::regclass);


--
-- Name: product_product_web product_id; Type: DEFAULT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.product_product_web ALTER COLUMN product_id SET DEFAULT nextval('public.product_product_web_product_id_seq'::regclass);


--
-- Name: res_departaments_web departament_id; Type: DEFAULT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_departaments_web ALTER COLUMN departament_id SET DEFAULT nextval('public.departaments_departament_id_seq'::regclass);


--
-- Name: res_partner_address_web res_partner_address_web_id; Type: DEFAULT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_partner_address_web ALTER COLUMN res_partner_address_web_id SET DEFAULT nextval('public.res_partner_address_web_res_partner_address_web_id_seq'::regclass);


--
-- Name: res_partner_session_web session_id; Type: DEFAULT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_partner_session_web ALTER COLUMN session_id SET DEFAULT nextval('public.res_partner_session_web_session_id_seq'::regclass);


--
-- Name: res_partner_verification_code_web code_id; Type: DEFAULT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_partner_verification_code_web ALTER COLUMN code_id SET DEFAULT nextval('public.res_partner_verification_code_web_code_id_seq'::regclass);


--
-- Name: res_partner_web res_partner_id; Type: DEFAULT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_partner_web ALTER COLUMN res_partner_id SET DEFAULT nextval('public.res_partner_web_res_partner_id_seq'::regclass);


--
-- Name: res_reports_web report_id; Type: DEFAULT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_reports_web ALTER COLUMN report_id SET DEFAULT nextval('public.reports_report_id_seq'::regclass);


--
-- Name: sale_order_line_web sale_order_line_id; Type: DEFAULT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.sale_order_line_web ALTER COLUMN sale_order_line_id SET DEFAULT nextval('public.sale_order_line_web_sale_order_line_id_seq'::regclass);


--
-- Name: sale_order_web sale_order_web_id; Type: DEFAULT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.sale_order_web ALTER COLUMN sale_order_web_id SET DEFAULT nextval('public.sale_order_web_sale_order_web_id_seq'::regclass);


--
-- Name: stock_location_web stock_location_id; Type: DEFAULT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.stock_location_web ALTER COLUMN stock_location_id SET DEFAULT nextval('public.stock_location_web_stock_location_id_seq'::regclass);


--
-- Name: stock_warehouse_web stock_warehouse_id; Type: DEFAULT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.stock_warehouse_web ALTER COLUMN stock_warehouse_id SET DEFAULT nextval('public.stock_warehouse_web_stock_warehouse_id_seq'::regclass);


--
-- Data for Name: product_category_web; Type: TABLE DATA; Schema: public; Owner: admin
--

COPY public.product_category_web (categ_id, odoo_category_id, name, diplay_name, complete_name, odoo_parent_id, parent_path, description, created_at, updated_at) FROM stdin;
1	970	TODOS	TODOS	TODOS	\N	970/		2025-08-11 22:44:08.98561-06	2025-08-11 22:44:08.98561-06
2	971	ITP	ITP	TODOS / ITP	970	970/971/		2025-08-11 22:44:08.98561-06	2025-08-11 22:44:08.98561-06
3	14	ACUARIO	ACUARIO	TODOS / ITP / ACUARIO	971	970/971/14/		2025-08-11 22:44:08.98561-06	2025-08-11 22:44:08.98561-06
4	972	VINILICA	VINILICA	TODOS / ITP / ACUARIO / VINILICA	14	970/971/14/972/		2025-08-11 22:44:08.98561-06	2025-08-11 22:44:08.98561-06
5	973	MASTER	MASTER	TODOS / ITP / ACUARIO / VINILICA / MASTER	972	970/971/14/972/973/		2025-08-11 22:44:08.98561-06	2025-08-11 22:44:08.98561-06
\.


--
-- Data for Name: product_colors; Type: TABLE DATA; Schema: public; Owner: admin
--

COPY public.product_colors (id, hex, name) FROM stdin;
\.


--
-- Data for Name: product_product_web; Type: TABLE DATA; Schema: public; Owner: admin
--

COPY public.product_product_web (product_id, name, default_code, list_price, uom_id, categ_id, odoo_product_id, created_at, updated_at, img, description, discount, title, barcode, use, prep, apli, color, tag) FROM stdin;
7	ACUACOVER VINILICA	25090290	1015.7801	518	971	71593	2025-08-12 12:09:09.414901-06	2025-08-12 12:09:09.414901-06	{/assets/1000x1000/acuacover_cubeta_1000.webp}		10		7501476294694				\N	\N
8	CLASSIC VINILICA	25040690	1018.99	518	971	250235	2025-08-12 12:09:09.414901-06	2025-08-12 12:09:09.414901-06	{/assets/1000x1000/classic_cubeta_1000.webp}	CLASSIC es un recubrimiento mate de alta calidad, elaborado con resina acrílica modificada de última generación. Es ecoamigable, libre de plomo, con gran durabilidad (hasta 5 años), excelente rendimiento, blancura y resistencia a rayos UV y hongos. Ideal para interiores y exteriores en proyectos habitacionales, residenciales, comerciales y hoteleros.	10		7501476243395	Puede aplicarse sobre yeso, cemento, concreto, block, panel de yeso, madera y más. Se recomienda el uso de Sellador Acrílico Entintable para optimizar resultados.	Las superficies deben estar secas, limpias y libres de impurezas. En concreto o yeso nuevo, dejar secar mínimo 30 días y neutralizar con ácido muriático (1:3). Luego aplicar el sellador adecuado antes de pintar. Para superficies ya pintadas, realizar prueba de adherencia y, si es necesario, lijar y eliminar brillo antes de sellar nuevamente.	Aplicable con brocha, rodillo, aspersión o airless, diluyendo máximo 15 % con agua limpia. Se recomienda agitar bien, aplicar dos manos y limpiar los equipos con agua y detergente común.	\N	\N
6	COVER MASTER ACRILICA	25010690	3194.4518	518	971	230793	2025-08-12 12:09:09.414901-06	2025-08-12 12:09:09.414901-06	{/assets/1000x1000/master_cubeta_1000.webp}	Pintura vinil-acrílica satinada de excelente poder cubriente, acabado terso y elaborada con materias primas de la más alta calidad.	10		7501476214395	Pintura flexible y ecológica, ideal para interiores y exteriores. Se adhiere bien a muros, yeso, cemento y tablaroca. Su fórmula cubre con facilidad y permite acabados tersos y satinados, aplicable con brocha, rodillo o equipo airless.	La superficie debe estar limpia, seca y libre de impurezas. En muros nuevos de concreto, yeso o cemento, se recomienda aplicar SELLALKALI diluido (3:1) y dejar secar 12 horas antes de pintar. Si ya hay pintura previa, se debe hacer una prueba de adherencia y, si es necesario, eliminar la capa antigua. En superficies con esmalte, es obligatorio lijar hasta quitar el brillo. Luego, aplicar SELLAMURO 501 diluido (3:1) y dejar secar 12 horas antes del acabado.	Puede aplicarse con brocha, rodillo, aspersión o equipo airless, diluyendo hasta un 15% con agua limpia. Se recomienda aplicar dos manos uniformes. Los equipos deben limpiarse con agua y detergente después de su uso.	#A54C2E	\N
2	TECNOBRIL ESMALTE	27036610	173.3831	11	972	270323	2025-08-12 12:04:56.894158-06	2025-08-12 12:04:56.894158-06	{/assets/1000x1000/tecnobril_litro_1000.webp}	Esmalte a base de resina alquidal, solventes aromáticos y alifáticos, y pigmentos libres de plomo, cumple con la norma NOM-123-SEMARNAT-1998 para contenido de VOC.	10		7501476201531	Esmalte brillante de secado al aire, resistente a la humedad y a la corrosión en ambientes moderados. Apto para uso industrial, profesional o doméstico, sobre metal, madera o vidrio, en interiores y exteriores.	La superficie debe estar limpia, seca y libre de impurezas. Si hay óxido, debe eliminarse antes de aplicar un primario adecuado. Para repintados, se recomienda lijar y aplicar Convertor® antes del esmalte. Usar sellador vinílico en concreto o yeso, y sellador de nitrocelulosa en madera para mejorar la adherencia y el acabado.	Agitar bien antes de usar. Diluir con aguarrás (15–20 %) para brocha o con thinner estándar (20–25 %) para aspersión. Aplicar dos capas con un intervalo de 3–4 horas. Limpiar el equipo con thinner estándar al finalizar.	\N	HOGAR
5	SELLAMURO 501	20080610	96.1251	11	971	266804	2025-08-12 12:04:56.894158-06	2025-08-12 12:04:56.894158-06	{/assets/1000x1000/501_litro_1000.webp}	Recubrimiento a base de emulsión acrílica modificada y materias primas de alta calidad.	0		7501476252311	El sellador Sellamuro 501 bloquea la porosidad del sustrato, mejora el rendimiento y prolonga la vida útil del acabado. Ideal para superficies nuevas o previamente tratadas.	La superficie debe estar seca, limpia y sin residuos. Resanar imperfecciones antes de aplicar el sellador.	Diluir 3:1 (agua:sellador) en superficies nuevas, 5:1 en yeso o superficies tratadas. Lijar o cepillar esmaltes hasta eliminar el brillo. Aplicar Sellamuro 501 y dejar secar completamente. Limpiar el equipo con agua y detergente.	\N	HOGAR
9	TECNOBRIL ESMALTE	27036690	2778.7623	518	972	270327	2025-08-12 12:09:09.414901-06	2025-08-12 12:09:09.414901-06	{/assets/1000x1000/tecnobril_cubeta_1000.webp}	Esmalte a base de resina alquidal, solventes aromáticos y alifáticos, y pigmentos libres de plomo, cumple con la norma NOM-123-SEMARNAT-1998 para contenido de VOC.	10		7501476201562	Esmalte brillante de secado al aire, resistente a la humedad y a la corrosión en ambientes moderados. Apto para uso industrial, profesional o doméstico, sobre metal, madera o vidrio, en interiores y exteriores.	La superficie debe estar limpia, seca y libre de impurezas. Si hay óxido, debe eliminarse antes de aplicar un primario adecuado. Para repintados, se recomienda lijar y aplicar Convertor® antes del esmalte. Usar sellador vinílico en concreto o yeso, y sellador de nitrocelulosa en madera para mejorar la adherencia y el acabado.	Agitar bien antes de usar. Diluir con aguarrás (15–20 %) para brocha o con thinner estándar (20–25 %) para aspersión. Aplicar dos capas con un intervalo de 3–4 horas. Limpiar el equipo con thinner estándar al finalizar.	\N	\N
10	ACRITERM IMPERM BLANCO 5 AÑOS	10035690	1354.9125	518	972	71490	2025-08-12 12:09:09.414901-06	2025-08-12 12:09:09.414901-06	{/assets/1000x1000/acriterm_5_1000.webp}	Impermeabilizante elastomérico de alta calidad, formulado con resinas acrílicas modificadas y fibras especiales. Garantiza una durabilidad mínima de 7 años, ideal para proteger losas, láminas, muros, madera y más. Actúa como aislante térmico y presenta gran resistencia a rayos UV, álcalis y deformaciones, con baja absorción de agua.	0		7501476254094	Se puede aplicar en superficies nuevas o ya impermeabilizadas, tras una correcta limpieza. En concreto o cemento, se recomienda neutralizar con ácido muriático (1:3) y sellar con SELAKALI®, ACUABOND® o ACRITERM® diluido (5:1), dejando secar mínimo 2 horas.	En repintados, es necesario realizar una prueba de adherencia y retirar impermeabilizantes viejos si es necesario. Luego, aplicar el sellador correspondiente.	La primera y segunda mano deben aplicarse sin diluir, usando rodillo o cepillo. La primera se aplica en un sentido y la segunda en sentido cruzado, dejando secar 4 a 6 horas entre manos. En zonas con grietas o juntas, se recomienda usar malla de refuerzo embebida en la primera capa.	\N	\N
11	BRILFAST	27040690	3720.3804	518	972	223274	2025-08-12 12:09:09.414901-06	2025-08-12 12:09:09.414901-06	{/assets/1000x1000/brilfast_cubeta_1000.webp}	El esmalte secado rápido BRILFAST® es un recubrimiento fabricado a base de  resina alquinal estirenada, pigmentos orgánicos e inorgánicos libres de plomo y solventes aromáticos	10		7501476201425	Esmalte de secado rápido, ideal para usos profesionales e industriales. Ofrece alta dureza, brillo y resistencia a la humedad y corrosión moderada. Se aplica en interiores o exteriores sobre metal, concreto, yeso, madera o vidrio.	La superficie debe estar limpia y libre de contaminantes. Si hay óxido, debe eliminarse con herramientas manuales o desengrasantes, y aplicar el primario adecuado. Usar sellador vinílico en concreto o yeso, y sellador de nitrocelulosa en madera. Para repintados, aplicar Convertor® y verificar compatibilidad con el recubrimiento anterior.	Agitar bien antes de usar. Para equipos LVLP, diluir con 75–85 % de thinner americano; con HVHP, diluir al 50–60 %. Aplicar de 2 a 3 manos, dejando 10–15 minutos entre capas. El espesor recomendado es de 1.5 a 2.5 mils de película seca.	\N	\N
12	C-PRICE VINILICA	10082890	608.7910	518	972	224083	2025-08-12 12:09:09.414901-06	2025-08-12 12:09:09.414901-06	{/assets/1000x1000/price_cubeta_1000.webp}		0		7501476261993				\N	\N
14	SELLAMURO 501	20080690	1325.1212	518	972	266806	2025-08-12 12:09:09.414901-06	2025-08-12 12:09:09.414901-06	{/assets/1000x1000/501_cubeta_1000.webp}	Recubrimiento a base de emulsión acrílica modificada y materias primas de alta calidad.	0		7501476252397	El sellador Sellamuro 501 bloquea la porosidad del sustrato, mejora el rendimiento y prolonga la vida útil del acabado. Ideal para superficies nuevas o previamente tratadas.	La superficie debe estar seca, limpia y sin residuos. Resanar imperfecciones antes de aplicar el sellador.	Diluir 3:1 (agua:sellador) en superficies nuevas, 5:1 en yeso o superficies tratadas. Lijar o cepillar esmaltes hasta eliminar el brillo. Aplicar Sellamuro 501 y dejar secar completamente. Limpiar el equipo con agua y detergente.	\N	\N
13	MIL	10100090	1661.3100	518	14	230781	2025-08-12 12:09:09.414901-06	2025-08-12 12:09:09.414901-06	{/assets/1000x1000/mil_cubeta_1000.webp}	Pintura acrílica modificada apta para uso en interiores y exteriores.	0		7501476215095	Recubrimiento de alta calidad con excelente poder cubriente y durabilidad; compatible con superficies como yeso, cemento, aplanados, tablaroca, block, madera, entre otros.	Las superficies deben estar limpias y secas. En concreto, yeso o cemento nuevos, aplicar sellador SELLALKALI diluido (3:1) y dejar secar 12 h. Para superficies pintadas, verificar adherencia; en caso de esmalte, lijar hasta eliminar brillo y aplicar SELLAMURO 501 tras limpiar.	Aplicable con brocha, rodillo o aspersión. Diluir máximo 15% con agua limpia, homogenizar y aplicar dos capas uniformes. Lavar el equipo con agua y detergente.	\N	\N
16	ACUACOVER VINILICA	25090240	236.2245	589	14	71595	2025-08-12 12:09:54.600854-06	2025-08-12 12:09:54.600854-06	{/assets/1000x1000/acuacover_galon_1000.webp}		10		7501476294649				\N	\N
5954	CATALIZADOR DORUS R397 P/A 900	00119410	406	481	758	107485	2025-11-21 13:43:55.258-06	2025-11-21 13:43:55.258-06	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
5936	RESANADOR 878 PINO	00110590	3224	518	973	125456	2025-11-21 13:24:47.776-06	2025-11-21 13:24:47.776-06	{/assets/1000x1000/acuacover_galon_1000.webp}	\N	\N	\N	\N	\N	\N	\N	\N	\N
5948	ADHESIVO 350	00113090	1891	517	758	33023	2025-11-21 13:43:55.246-06	2025-11-21 13:43:55.246-06	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
5950	ADHESIVO A900	00119390	1473	524	758	33031	2025-11-21 13:43:55.251-06	2025-11-21 13:43:55.251-06	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
5952	ADHESIVO 8500	00111020	1470	524	758	128268	2025-11-21 13:43:55.25-06	2025-11-21 13:43:55.25-06	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
5956	ADHESIVO 910	00119599	29209	537	758	33030	2025-11-21 13:43:55.258-06	2025-11-21 13:43:55.258-06	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
42	LIJA MADERA A/C81 150   	00210015	7	632	973	119178	2025-08-22 14:01:13.361-06	2025-08-22 14:01:13.361-06	{/assets/1000x1000/acuacover_galon_1000.webp}	\N	\N	\N	799592007800	\N	\N	\N	\N	\N
43	LIJA MADERA A/C81 180     	00210018	7	632	973	119179	2025-08-22 14:01:13.361-06	2025-08-22 14:01:13.361-06	{/assets/1000x1000/acuacover_galon_1000.webp}	\N	\N	\N	799592199222	\N	\N	\N	\N	\N
44	LIJA MADERA A/C81 220          	00210022	7	632	973	119180	2025-08-22 14:01:13.362-06	2025-08-22 14:01:13.362-06	{/assets/1000x1000/acuacover_galon_1000.webp}	\N	\N	\N	799592118407	\N	\N	\N	\N	\N
45	LIJA MADERA A/C81 240       	00210024	7	632	973	119181	2025-08-22 14:01:13.362-06	2025-08-22 14:01:13.362-06	{/assets/1000x1000/acuacover_galon_1000.webp}	\N	\N	\N	799592118414	\N	\N	\N	\N	\N
46	LIJA MADERA D81 80             	00210008	10	632	973	119188	2025-08-22 14:01:13.363-06	2025-08-22 14:01:13.363-06	{/assets/1000x1000/acuacover_galon_1000.webp}	\N	\N	\N	799592000603	\N	\N	\N	\N	\N
1	COVER MASTER ACRILICA	25010610	199.0590	11	971	230789	2025-08-12 12:04:56.894158-06	2025-08-12 12:04:56.894158-06	{/assets/1000x1000/master_litro_1000.webp}	Pintura vinil-acrílica satinada de excelente poder cubriente, acabado terso y elaborada con materias primas de la más alta calidad.	10		7501476214319	Pintura flexible y ecológica, ideal para interiores y exteriores. Se adhiere bien a muros, yeso, cemento y tablaroca. Su fórmula cubre con facilidad y permite acabados tersos y satinados, aplicable con brocha, rodillo o equipo airless.	La superficie debe estar limpia, seca y libre de impurezas. En muros nuevos de concreto, yeso o cemento, se recomienda aplicar SELLALKALI diluido (3:1) y dejar secar 12 horas antes de pintar. Si ya hay pintura previa, se debe hacer una prueba de adherencia y, si es necesario, eliminar la capa antigua. En superficies con esmalte, es obligatorio lijar hasta quitar el brillo. Luego, aplicar SELLAMURO 501 diluido (3:1) y dejar secar 12 horas antes del acabado.	Puede aplicarse con brocha, rodillo, aspersión o equipo airless, diluyendo hasta un 15% con agua limpia. Se recomienda aplicar dos manos uniformes. Los equipos deben limpiarse con agua y detergente después de su uso.	\N	\N
3	BRILFAST	27040010	220.1124	11	973	223272	2025-08-12 12:04:56.894158-06	2025-08-12 12:04:56.894158-06	{/assets/1000x1000/brilfast_litro_1000.webp}	El esmalte secado rápido BRILFAST® es un recubrimiento fabricado a base de  resina alquinal estirenada, pigmentos orgánicos e inorgánicos libres de plomo y solventes aromáticos	0		7501476201289	Esmalte de secado rápido, ideal para usos profesionales e industriales. Ofrece alta dureza, brillo y resistencia a la humedad y corrosión moderada. Se aplica en interiores o exteriores sobre metal, concreto, yeso, madera o vidrio.	La superficie debe estar limpia y libre de contaminantes. Si hay óxido, debe eliminarse con herramientas manuales o desengrasantes, y aplicar el primario adecuado. Usar sellador vinílico en concreto o yeso, y sellador de nitrocelulosa en madera. Para repintados, aplicar Convertor® y verificar compatibilidad con el recubrimiento anterior.	Agitar bien antes de usar. Para equipos LVLP, diluir con 75–85 % de thinner americano; con HVHP, diluir al 50–60 %. Aplicar de 2 a 3 manos, dejando 10–15 minutos entre capas. El espesor recomendado es de 1.5 a 2.5 mils de película seca.	\N	TECHO
5949	ADHESIVO 850	00110099	16906	541	758	33029	2025-11-21 13:43:55.247-06	2025-11-21 13:43:55.246-06	\N	\N	\N	\N	7501055305391	\N	\N	\N	\N	\N
5951	ADHESIVO 350	00113099	16402	537	758	33024	2025-11-21 13:43:55.252-06	2025-11-21 13:43:55.252-06	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
5953	ADHESIVO A900	00119399	15902	537	758	33032	2025-11-21 13:43:55.255-06	2025-11-21 13:43:55.255-06	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
5955	ADHESIVO DORUS FD 542-3057	00119690	1298	524	758	33033	2025-11-21 13:43:55.257-06	2025-11-21 13:43:55.257-06	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
4	MIL	10100010	138.3029	11	971	230778	2025-08-12 12:04:56.894158-06	2025-08-12 12:04:56.894158-06	{/assets/1000x1000/mil_litro_1000.webp}	Pintura acrílica modificada apta para uso en interiores y exteriores.	0		7501476215019	Recubrimiento de alta calidad con excelente poder cubriente y durabilidad; compatible con superficies como yeso, cemento, aplanados, tablaroca, block, madera, entre otros.	Las superficies deben estar limpias y secas. En concreto, yeso o cemento nuevos, aplicar sellador SELLALKALI diluido (3:1) y dejar secar 12 h. Para superficies pintadas, verificar adherencia; en caso de esmalte, lijar hasta eliminar brillo y aplicar SELLAMURO 501 tras limpiar.	Aplicable con brocha, rodillo o aspersión. Diluir máximo 15% con agua limpia, homogenizar y aplicar dos capas uniformes. Lavar el equipo con agua y detergente.	\N	CASA
\.


--
-- Data for Name: res_departaments_web; Type: TABLE DATA; Schema: public; Owner: admin
--

COPY public.res_departaments_web (departament_id, name_departament, email, slug_departament, created_at, updated_at) FROM stdin;
1	Ventas	treckerformal@gmail.com	ventas	2025-09-26 15:22:53.0435	2025-09-26 15:22:53.0435-06
2	Sistemas	treckerformal@gmail.com	sistemas	2025-09-26 15:22:53.0435	2025-09-26 15:22:53.0435-06
3	Infraestructura	treckerformal@gmail.com	infraestructura	2025-09-26 15:22:53.0435	2025-09-26 15:22:53.0435-06
\.


--
-- Data for Name: res_partner_address_web; Type: TABLE DATA; Schema: public; Owner: admin
--

COPY public.res_partner_address_web (res_partner_address_web_id, name, street, number_street, neighborhood, zip_code, city, state, res_partner_id, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: res_partner_session_web; Type: TABLE DATA; Schema: public; Owner: admin
--

COPY public.res_partner_session_web (session_id, res_partner_id, session_token, odoo_token, created_at, expires_at) FROM stdin;
\.


--
-- Data for Name: res_partner_verification_code_web; Type: TABLE DATA; Schema: public; Owner: admin
--

COPY public.res_partner_verification_code_web (code_id, email, code) FROM stdin;
11	treckerformal@gmail.comn	6267955
71	treckerformal@gmail.com	4819302
\.


--
-- Data for Name: res_partner_web; Type: TABLE DATA; Schema: public; Owner: admin
--

COPY public.res_partner_web (res_partner_id, name, vat, role, category_id, street_name, street_number, street_number_2, zip, phone, mobile, email, username, password, odoo_partner_id, cfdi_usage, l10n_mx_edi_fiscal_regime, is_active, created_at, updated_at, first_name, last_name) FROM stdin;
\.


--
-- Data for Name: res_reports_web; Type: TABLE DATA; Schema: public; Owner: admin
--

COPY public.res_reports_web (report_id, name_store, name_departament, email_departament, user_name, user_phone, user_email, report_title, report_message, created_at, updated_at) FROM stdin;
1	name_store	name_departament	email_departament	user_name	user_phone	user_email	report_title	report_message	2025-09-26 15:37:54.153396	2025-09-26 15:37:54.153396-06
2	TechZone Central	Soporte Técnico	soporte@techzone.fake	Juan Pérez	8711982988	juanperez@example.com	Problema con el pedido #A1023	a	2025-09-26 15:43:18.112528	2025-09-26 15:43:18.112528-06
3	TechZone Central	Soporte Técnico	soporte@techzone.fake	Juan Pérez	8711982988	juanperez@example.com	Problema con el pedido #A1023	a	2025-11-07 13:28:19.456537	2025-11-07 13:28:19.456537-06
\.


--
-- Data for Name: sale_order_line_web; Type: TABLE DATA; Schema: public; Owner: admin
--

COPY public.sale_order_line_web (sale_order_line_id, product_odoo_id, name, product_uom_qty, product_uom_id, price_unit, purchase_price, tax_id, quantity_currently, discount, product_promotion_id, combo_promotion_lne_id, sale_order_web_id, image, img, color, colorname) FROM stdin;
\.


--
-- Data for Name: sale_order_web; Type: TABLE DATA; Schema: public; Owner: admin
--

COPY public.sale_order_web (sale_order_web_id, partner_web_id, partner_invoice_web_id, partner_shipping_web_id, number_oc, customer_due_amt, warehouse_web_id, location_web_id, total_receivable, status, folio_ecommerce, folio_odoo, sale_odoo_id, date, date_order, delivery_type) FROM stdin;
8	16	\N	\N	\N	\N	\N	\N	\N	draft	\N	\N	\N	2025-12-05 12:40:06.354-06	\N	\N
\.


--
-- Data for Name: stock_location_web; Type: TABLE DATA; Schema: public; Owner: admin
--

COPY public.stock_location_web (stock_location_id, name, odoo_id, stock_warehouse_id, created_at, updated_at) FROM stdin;
1	1/Existencias	35	1	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
2	2/Existencias	36	2	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
3	3/Existencias	37	3	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
4	4/Existencias	38	4	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
5	A/Existencias	39	5	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
6	B/Existencias	40	6	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
7	C/Existencias	41	7	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
8	D/Existencias	42	8	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
9	E/Existencias	43	9	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
10	F/Existencias	44	10	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
11	G/Existencias	45	11	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
12	H/Existencias	46	12	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
13	I/Existencias	47	13	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
14	J/Existencias	48	14	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
15	K/Existencias	49	15	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
16	L/Existencias	50	16	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
17	M/Existencias	51	17	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
18	N/Existencias	52	18	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
19	O/Existencias	53	19	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
20	P/Existencias	54	20	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
21	Q/Existencias	55	21	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
22	R/Existencias	56	22	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
23	WH/Existencias	1	23	2025-09-26 15:14:05.266648-06	2025-09-26 15:14:05.266648-06
\.


--
-- Data for Name: stock_warehouse_web; Type: TABLE DATA; Schema: public; Owner: admin
--

COPY public.stock_warehouse_web (stock_warehouse_id, name, internal_reference, odoo_id, created_at, updated_at, lat, lng, description, img) FROM stdin;
1	Bodega 1 Laguna	1	35	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
2	Almacen Devoluciones	2	36	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
3	Bodega 3 Durango	3	37	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
4	Bodega 4 Saltillo	4	38	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
5	Sucursal A Cuauhtemoc	A	39	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
6	Sucursal B Lázaro Cardenas	B	40	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
7	Sucursal C Allende	C	41	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
8	Sucursal D Calle 12	D	42	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
9	Sucursal E Madero	E	43	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
10	Sucursal F Ávila Camacho	F	44	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
11	Sucursal G División	G	45	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
12	Sucursal H Juárez	H	46	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
13	Sucursal I Aviación	I	47	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
14	Sucursal J Bravo	J	48	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
15	Sucursal K Lázaro Cárdenas	K	49	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
16	Sucursal L 5 de Febrero	L	50	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
17	Sucursal M La Fragua	M	51	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
18	Sucursal N Juventud	N	52	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
19	Sucursal O Cardenas	O	53	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
20	Sucursal P Urrea	P	54	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
21	Sucursal Q Abastos	Q	55	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
22	Sucursal R Arista	R	56	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
23	San Francisco	WH	1	2025-09-26 14:41:34.20371-06	2025-09-26 14:41:34.20371-06	\N	\N	\N	\N
24	Acuario1	A	69	\N	\N	25.538348920790092	-103.41383360483547	si	{https://flif.info/example-images/fish.png}
25	Acuario2	A	73	\N	\N	25.54788575531708	-103.39297306740954	si	{https://flif.info/example-images/fish.png}
26	Acuario3	A	70	\N	\N	25.5512451294244	-103.3329204620966	si	{https://flif.info/example-images/fish.png}
27	Acuario4	A	71	\N	\N	25.55504307689172	-103.37444700298607	si	{https://flif.info/example-images/fish.png}
28	Acuario5	A	72	\N	\N	35.047658092073455	-116.91685806848317	si	{https://flif.info/example-images/fish.png}
\.


--
-- Name: departaments_departament_id_seq; Type: SEQUENCE SET; Schema: public; Owner: admin
--

SELECT pg_catalog.setval('public.departaments_departament_id_seq', 3, true);


--
-- Name: product_category_web_categ_id_seq; Type: SEQUENCE SET; Schema: public; Owner: admin
--

SELECT pg_catalog.setval('public.product_category_web_categ_id_seq', 5, true);


--
-- Name: product_product_web_product_id_seq; Type: SEQUENCE SET; Schema: public; Owner: admin
--

SELECT pg_catalog.setval('public.product_product_web_product_id_seq', 5956, true);


--
-- Name: reports_report_id_seq; Type: SEQUENCE SET; Schema: public; Owner: admin
--

SELECT pg_catalog.setval('public.reports_report_id_seq', 3, true);


--
-- Name: res_partner_address_web_res_partner_address_web_id_seq; Type: SEQUENCE SET; Schema: public; Owner: admin
--

SELECT pg_catalog.setval('public.res_partner_address_web_res_partner_address_web_id_seq', 48, true);


--
-- Name: res_partner_session_web_session_id_seq; Type: SEQUENCE SET; Schema: public; Owner: admin
--

SELECT pg_catalog.setval('public.res_partner_session_web_session_id_seq', 48, true);


--
-- Name: res_partner_verification_code_web_code_id_seq; Type: SEQUENCE SET; Schema: public; Owner: admin
--

SELECT pg_catalog.setval('public.res_partner_verification_code_web_code_id_seq', 71, true);


--
-- Name: res_partner_web_res_partner_id_seq; Type: SEQUENCE SET; Schema: public; Owner: admin
--

SELECT pg_catalog.setval('public.res_partner_web_res_partner_id_seq', 16, true);


--
-- Name: sale_order_line_web_sale_order_line_id_seq; Type: SEQUENCE SET; Schema: public; Owner: admin
--

SELECT pg_catalog.setval('public.sale_order_line_web_sale_order_line_id_seq', 75, true);


--
-- Name: sale_order_web_sale_order_web_id_seq; Type: SEQUENCE SET; Schema: public; Owner: admin
--

SELECT pg_catalog.setval('public.sale_order_web_sale_order_web_id_seq', 8, true);


--
-- Name: stock_location_web_stock_location_id_seq; Type: SEQUENCE SET; Schema: public; Owner: admin
--

SELECT pg_catalog.setval('public.stock_location_web_stock_location_id_seq', 23, true);


--
-- Name: stock_warehouse_web_stock_warehouse_id_seq; Type: SEQUENCE SET; Schema: public; Owner: admin
--

SELECT pg_catalog.setval('public.stock_warehouse_web_stock_warehouse_id_seq', 24, true);


--
-- Name: res_departaments_web departaments_pkey; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_departaments_web
    ADD CONSTRAINT departaments_pkey PRIMARY KEY (departament_id);


--
-- Name: product_category_web product_category_web_pkey; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.product_category_web
    ADD CONSTRAINT product_category_web_pkey PRIMARY KEY (categ_id);


--
-- Name: product_colors product_colors_pkey; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.product_colors
    ADD CONSTRAINT product_colors_pkey PRIMARY KEY (id);


--
-- Name: product_product_web product_product_web_pkey; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.product_product_web
    ADD CONSTRAINT product_product_web_pkey PRIMARY KEY (product_id);


--
-- Name: res_reports_web reports_pkey; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_reports_web
    ADD CONSTRAINT reports_pkey PRIMARY KEY (report_id);


--
-- Name: res_partner_address_web res_partner_address_web_pkey; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_partner_address_web
    ADD CONSTRAINT res_partner_address_web_pkey PRIMARY KEY (res_partner_address_web_id);


--
-- Name: res_partner_session_web res_partner_session_web_odoo_token_key; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_partner_session_web
    ADD CONSTRAINT res_partner_session_web_odoo_token_key UNIQUE (odoo_token);


--
-- Name: res_partner_session_web res_partner_session_web_pkey; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_partner_session_web
    ADD CONSTRAINT res_partner_session_web_pkey PRIMARY KEY (session_id);


--
-- Name: res_partner_session_web res_partner_session_web_session_token_key; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_partner_session_web
    ADD CONSTRAINT res_partner_session_web_session_token_key UNIQUE (session_token);


--
-- Name: res_partner_verification_code_web res_partner_verification_code_web_pkey; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_partner_verification_code_web
    ADD CONSTRAINT res_partner_verification_code_web_pkey PRIMARY KEY (code_id);


--
-- Name: res_partner_web res_partner_web_category_id_key; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_partner_web
    ADD CONSTRAINT res_partner_web_category_id_key UNIQUE (category_id);


--
-- Name: res_partner_web res_partner_web_email_key; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_partner_web
    ADD CONSTRAINT res_partner_web_email_key UNIQUE (email);


--
-- Name: res_partner_web res_partner_web_odoo_partner_id_key; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_partner_web
    ADD CONSTRAINT res_partner_web_odoo_partner_id_key UNIQUE (odoo_partner_id);


--
-- Name: res_partner_web res_partner_web_pkey; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_partner_web
    ADD CONSTRAINT res_partner_web_pkey PRIMARY KEY (res_partner_id);


--
-- Name: res_partner_web res_partner_web_username_key; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_partner_web
    ADD CONSTRAINT res_partner_web_username_key UNIQUE (username);


--
-- Name: res_partner_web res_partner_web_vat_key; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_partner_web
    ADD CONSTRAINT res_partner_web_vat_key UNIQUE (vat);


--
-- Name: sale_order_line_web sale_order_line_web_pkey; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.sale_order_line_web
    ADD CONSTRAINT sale_order_line_web_pkey PRIMARY KEY (sale_order_line_id);


--
-- Name: sale_order_web sale_order_web_pkey; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.sale_order_web
    ADD CONSTRAINT sale_order_web_pkey PRIMARY KEY (sale_order_web_id);


--
-- Name: stock_location_web stock_location_web_odoo_id_key; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.stock_location_web
    ADD CONSTRAINT stock_location_web_odoo_id_key UNIQUE (odoo_id);


--
-- Name: stock_location_web stock_location_web_pkey; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.stock_location_web
    ADD CONSTRAINT stock_location_web_pkey PRIMARY KEY (stock_location_id);


--
-- Name: stock_warehouse_web stock_warehouse_web_odoo_id_key; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.stock_warehouse_web
    ADD CONSTRAINT stock_warehouse_web_odoo_id_key UNIQUE (odoo_id);


--
-- Name: stock_warehouse_web stock_warehouse_web_pkey; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.stock_warehouse_web
    ADD CONSTRAINT stock_warehouse_web_pkey PRIMARY KEY (stock_warehouse_id);


--
-- Name: res_partner_address_web res_partner_address_web_res_partner_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_partner_address_web
    ADD CONSTRAINT res_partner_address_web_res_partner_id_fkey FOREIGN KEY (res_partner_id) REFERENCES public.res_partner_web(res_partner_id);


--
-- Name: res_partner_session_web res_partner_session_web_res_partner_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.res_partner_session_web
    ADD CONSTRAINT res_partner_session_web_res_partner_id_fkey FOREIGN KEY (res_partner_id) REFERENCES public.res_partner_web(res_partner_id) ON DELETE CASCADE;


--
-- Name: sale_order_line_web sale_order_line_web_sale_order_web_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.sale_order_line_web
    ADD CONSTRAINT sale_order_line_web_sale_order_web_id_fkey FOREIGN KEY (sale_order_web_id) REFERENCES public.sale_order_web(sale_order_web_id);


--
-- Name: stock_location_web stock_location_web_stock_warehouse_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.stock_location_web
    ADD CONSTRAINT stock_location_web_stock_warehouse_id_fkey FOREIGN KEY (stock_warehouse_id) REFERENCES public.stock_warehouse_web(stock_warehouse_id) ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

