INSERT INTO res_warehouse_web (name_store, internal_reference, slug_store)
VALUES ('Cuauhtémoc', 'A', 'cuauhtemoc'), ('Lázaro Cárdenas', 'B', 'lazaro-cardenas'), ('Allende', 'C', 'allende'), 
('Calle 12', 'D', 'calle-12'), ('Madero', 'E', 'madero'), ('Ávila Camacho', 'F', 'avila-camacho'), 
('Dvisión del Norte', 'G', 'division-del-norte'), ('Juárez', 'H', 'juarez'), ('Aviación', 'I', 'aviacion'), 
('Bravo', 'J', 'bravo'), ('Lázaro Cardenas Dgo', 'K', 'lazaro-cardenas-dgo'), ('5 de Febrero Dgo', 'L', '5-de-febrero-dgo'), 
('Lafragua Saltillo', 'M', 'lafragua-saltillo'), ('Juventud Dgo', 'N', 'juventud-dgo'), 
('Cardenas Saltillo', 'O', 'cardenas-saltillo');

INSERT INTO res_departaments_web (name_departament, email, slug_departament) 
VALUES ('Ventas', 'aangelmurv@gmail.com', 'ventas'), ('Sistemas', '23170010@uttcampus.edu.mx', 'sistemas'), 
('Infraestructura', 'angelmurillov60@gmail.com', 'infraestructura');

INSERT INTO stock_warehouse_web (name, internal_reference, odoo_id)  VALUES 
('Bodega 1 Laguna', '1', 35), ('Almacen Devoluciones', '2', 36), ('Bodega 3 Durango', '3', 37),
('Bodega 4 Saltillo', '4', 38), ('Sucursal A Cuauhtemoc', 'A', 39), ('Sucursal B Lázaro Cardenas', 'B', 40),
('Sucursal C Allende', 'C', 41), ('Sucursal D Calle 12', 'D', 42), ('Sucursal E Madero', 'E', 43),
('Sucursal F Ávila Camacho', 'F', 44), ('Sucursal G División', 'G', 45), ('Sucursal H Juárez', 'H', 46),
('Sucursal I Aviación', 'I', 47), ('Sucursal J Bravo', 'J', 48), ('Sucursal K Lázaro Cárdenas', 'K', 49),
('Sucursal L 5 de Febrero', 'L', 50), ('Sucursal M La Fragua', 'M', 51), ('Sucursal N Juventud', 'N', 52),
('Sucursal O Cardenas', 'O', 53), ('Sucursal P Urrea', 'P', 54), ('Sucursal Q Abastos', 'Q', 55), 
('Sucursal R Arista', 'R', 56), ('San Francisco', 'WH', 1);

INSERT INTO stock_location_web (name, odoo_id, stock_warehouse_id) VALUES 
('1/Existencias', 35, 1), ('2/Existencias', 36, 2), ('3/Existencias', 37, 3), 
('4/Existencias', 38, 4), ('A/Existencias', 39, 5), ('B/Existencias', 40, 6),
('C/Existencias', 41, 7), ('D/Existencias', 42, 8), ('E/Existencias', 43, 9),
('F/Existencias', 44, 10), ('G/Existencias', 45, 11), ('H/Existencias', 46, 12),
('I/Existencias', 47, 13), ('J/Existencias', 48, 14), ('K/Existencias', 49, 15),
('L/Existencias', 50, 16), ('M/Existencias', 51, 17), ('N/Existencias', 52, 18),
('O/Existencias', 53, 19), ('P/Existencias', 54, 20), ('Q/Existencias', 55, 21),
('R/Existencias', 56, 22), ('WH/Existencias', 1, 23);


Datos de Identificación:
- res_partner_id
- name (first_name + last_name)
- vat
- role
- category_id

Dirección:
- street_name
- street_number
- street_number2
- zip
- city_id
- state_id
- country_id

Datos de Contacto:
- phone
- mobile
- email

Información de Cuenta:
- password
- odoo_id
- cfdi_usage
- l10n_mx_edi_fiscal_regime

Tiempos de Registro:
- created_at
- updated_at

Estado:
- is_active