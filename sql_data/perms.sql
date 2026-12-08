use bcj_company_db;

-- standard access for it role
grant select (staff_id, username, full_name, work_email, job_position) 
	on bcj_company_db.bcj_company_staff to 'it_role';
grant select (artist_id, artist_name, email) 
	on bcj_company_db.artist_info to 'it_role';
grant select 
	on bcj_company_db.artist_releases to 'it_role';
grant select, insert, update 
	on bcj_company_db.incident_reports to 'it_role';

--  managing artist without access to bank info 
grant select (staff_id, username, full_name, work_email, job_position)
	on bcj_company_db.bcj_company_staff to 'manager';
grant select (artist_id, artist_name, age, email), insert, update (artist_name, age, email)
	on bcj_company_db.artist_info to 'manager';
grant select (contract_id, artist_id, artist_type, start_date)
	on bcj_company_db.artist_contracts to 'manager';
grant select, insert, update
	on bcj_company_db.artist_releases to 'manager';
grant select, insert, update
	on bcj_company_db.incident_reports to 'manager';

-- has access to salary, bank accounts, and contract royalties
grant select (staff_id, username, full_name, work_email, job_position, salary), update (salary)
  on bcj_company_db.bcj_company_staff to 'head_of_finance';
grant select (artist_id, artist_name, email, bank_account_number), update (bank_account_number)
  on bcj_company_db.artist_info to 'head_of_finance';
grant select, update (royalty_rate)
  on bcj_company_db.artist_contracts to 'head_of_finance';

-- managing contracts and non-financial details
grant select (artist_id, artist_name, age, email)
  on bcj_company_db.artist_info to 'contract_reviewer';
grant select, insert, update
  on bcj_company_db.artist_contracts to 'contract_reviewer';
grant select
  on bcj_company_db.artist_releases to 'contract_reviewer';

-- deals with interviews and reporting only
grant select (artist_id, artist_name)
  on bcj_company_db.artist_info to 'studio_reporter';
grant insert on bcj_company_db.artist_releases to 'studio_reporter';
grant select, insert
  on bcj_company_db.incident_reports to 'studio_reporter';

flush privileges;