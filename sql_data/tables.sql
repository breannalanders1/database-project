create database if not exists bcj_company_db;
use bcj_company_db;

create table if not exists bcj_company_staff(
staff_id int auto_increment primary key,
username varchar(50) not null unique,
full_name varchar(50) not null,
work_email varchar(100) not null unique,
job_position varchar(50) not null,
salary decimal(10,2)
);

create table if not exists artist_info(
artist_id int auto_increment primary key,
artist_name varchar(50) not null unique,
age int not null,
email varchar(50) not null,
bank_account_number varchar(50) not null
);

create table if not exists artist_contracts(
contract_id int auto_increment primary key,
artist_id int not null,
artist_type varchar(50) not null,
start_date date not null,
royalty_rate decimal(6,2),
foreign key (artist_id) 
references artist_info(artist_id)
);

create table if not exists artist_releases(
release_id int auto_increment primary key,
artist_id int not null,
song_title varchar(100) not null, 
release_date date not null,
foreign key (artist_id) 
references artist_info(artist_id)
);

create table if not exists incident_reports(
report_id int auto_increment primary key,
release_id int,
incident_type varchar(100) not null,
reported_by varchar(50) not null,
source_type varchar(50) not null,
incident_status varchar(50) not null,
foreign key (release_id) 
references artist_releases(release_id)
);
