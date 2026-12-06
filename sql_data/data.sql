use bcj_company_db;

insert into bcj_company_staff (username, full_name, work_email, job_position, salary) values 
('wford','William Ford', 'william.ford@bcjcompany.com','IT Specialist', 85000.00),
('smiller','Sharon Miller','sharon.miller@bcjcompany.com','Head of Finance',115000.00),
('jreilly','Jay Reilly','jay.reilly@bcjcompany.com','Contract Reviewer', 75000.00),
('snguyen','Susan Nguyen','susan.nguyen@bcjcompany.com','Manager', 95000.00),
('jthomas','Joseph Thomas','joseph.thomas@bcjcompany.com','Studio Reporter', 68000.00);

insert into artist_info (artist_name, age, email, bank_account_number) values 
('Glaive', '21', 'glaivebookings@bcjcompany', '3256'),
('Rauw Alejandro', '33', 'rwmusic@bcjcompany.com', '5748'),
('Underscores','26', 'under_scores@bcjcompany', '4366'),
('Yves', '29', 'yves@bcjcompany.com', '1093');

insert into artist_contracts (artist_id, artist_type, start_date, royalty_rate) values 
(1,'Recording Artist','2023-03-12', 16.00),
(2,'Recording Artist','2019-01-08', 18.50),
(3,'Composer / Recording Artist','2025-08-22',14.50),
(4,'Recording Artist','2026-11-23', 13.00);

insert into artist_releases (artist_id, song_title, release_date) values 
(1,'Yall', '2025-09-25'),
(2,'Saturno', '2027-01-04'),
(3,'U', '2026-03-12'),
(4, 'LOOP', '2027-02-01');

insert into incident_reports(release_id, incident_type, reported_by, source_type, incident_status) values 
(1,'Wrong Album Released', 'snguyen', 'Internal', 'Open'),
(2,'Project Leak', 'wford', 'External', 'Resolved' ),
(3,'No Pay Recieved','snguyen', 'Internal', 'Under Investigation'),
(4,'Staged Leak', 'jthomas', 'Internal', 'Open' );
