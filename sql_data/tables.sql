create table company_staff(
staff_id int auto_increment primary key,
username varchar(50) not null unique,
full_name varchar(50) not null,
work_email varchar(100) not null unique,
job_position varchar(50) not null
);

create table artist_info (
artist_name varchar(50) not null
);
