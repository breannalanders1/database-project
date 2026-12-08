# BCJ Music Company Database Access Control Security Project

Security Policies and Implementations class project created to test BCJ Music Company's database while handling the database password securely and using parameterized queries for hypothetical input.

---

## Project Setup
* **index.js** — Creates and exports the MySQL connection pool using credentials loaded from `.env`
* **functions.js** — Implements the add and search functions, addRecords and searchRecords, with parameterized queries and table/column allow-lists
* **testFile.js** — Tests the functions created to check the allowed and denied operations across user accounts (`wford`, `smiller`, `jreilly`, `snguyen`, `jthomas`)
* **.github/workflows/test-db.yml** — Helps with database setup and runs setup scripts using a repository secret (`${{ secrets.DB_PASSWORD }}`)
* **.env** — Local environment variables (excluded via `.gitignore`)

## Roles & Accounts Tested
* **`wford` - it_role:** Allowed to search `artist_releases` and handle other it related tasks, but cannot read `artist_contracts`
* **`smiller` - head_of_finance:** Allowed to search information related to finance but denied insert on non-financial fields 
* **`jreilly` - contract_reviewer:** Allowed to search `artist_releases` and `artist_contracts` but cannot insert in `artist_releases` (read vs write separation on releases)
* **`snguyen` - manager:** Manages artist profiles, releases, incidents and non-financial fields, but cannot access financial information (salary and bank account number)
* **`jthomas` - studio_reporter:** Only allowed to log new artist releases and reports while having basic information access to artists (write vs read segregation of duties with `jreilly`)

## Setup & Verification
1. Configure local environment variables in `.env` following `.env.example` file (do not commit `.env` and put file in `.gitignore` )
2. Apply database schema, data, and role/column grants in MySQL (`bcj_company_db`)
   a) Run .sql scripts top-to-bottom by starting with tables -> data -> users -> perms
3. Run `node testFile.js` to test allowed and denied actions

## GitHub Actions Secret Usage
* Store the non-production test database password in GitHub under **Settings → Secrets and variables → Actions** (for example, `DB_PASSWORD`)
* Reference the password as `${{ secrets.DB_PASSWORD }}` inside `.github/workflows/test-db.yml`

##  Project Structure

```text
\security-fp26
├── \.github\workflows                  
│   ├── project.yml
├── \node_modules            
├── \sql_data                    # MySQl scripts
│     ├──  data.sql            
|     ├── perms.sql             
│     ├──  tables.sql
|     ├──  users.sql
|   ── .env.example
|   ── .gitignore
|   ── functions.js    # database code for searchRecords and addRecords function 
|   ── index.js         #sets up connection with .env
|   ── package-lock.json
|   ── package.json
|   ── testFile.js     #tests each role and functions
└── README.md
