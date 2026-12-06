use bcj_company_db;

create role if not exists 'it_role', 'head_of_finance', 'contract_reviewer', 'manager', 'studio_reporter';

create user if not exists 'wford'@'localhost' identified by 'ENTER_PASSWORD';
create user if not exists 'smiller'@'localhost' identified by 'ENTER_PASSWORD';
create user if not exists 'jreilly'@'localhost' identified by 'ENTER_PASSWORD';
create user if not exists 'snguyen'@'localhost' identified by 'ENTER_PASSWORD';
create user if not exists 'jthomas'@'localhost' identified by 'ENTER_PASSWORD';

grant 'it_role' to 'wford'@'localhost';
grant 'head_of_finance' to 'smiller'@'localhost';
grant 'contract_reviewer' to 'jreilly'@'localhost';
grant 'manager' to 'snguyen'@'localhost';
grant 'studio_reporter' to 'jthomas'@'localhost';


set default role all to 'wford'@'localhost', 'smiller'@'localhost', 'jreilly'@'localhost','snguyen'@'localhost', 'jthomas'@'localhost';
