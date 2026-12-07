const {pool, getPoolConnection} = require('./index.js');

const allowAdd = {
    artist_contracts:["artist_id","artist_type", "start_date","royalty_rate"],
    artist_releases:["artist_id", "song_title", "release_date"],
    incident_reports:["release_id", "incident_type", "reported_by", "source_type", "incident_status"],
};

const allowSearch = {
    bcj_company_staff:["staff_id", "username", "full_name", "work_email", "job_position"],
    artist_info:["artist_id", "artist_name", "age", "email"],
    artist_contracts:["contract_id", "artist_id", "artist_type", "start_date"],
    artist_releases:["release_id", "artist_id", "song_title", "release_date"],
    incident_reports:["report_id","release_id", "reported_by", "incident_type", "incident_status", "source_type"],
};

async function addRecords(tableName, data, staffUser, staffPassword) {
    const allowedColumns = allowAdd[tableName];
    if (!allowedColumns) {
        throw new Error(`Adding records to this table is not allowed.`);
    }

    const columns = [];
    const placeholders = [];
    const values = [];

    for (const column of allowedColumns) {
        if (data[column] !== undefined) {
            columns.push(column);
            placeholders.push('?');
            values.push(data[column]);
        }
    }
    if (columns.length === 0) {
        throw new Error(`No valid columns provided.`);
    }
    const sql = `INSERT INTO ${tableName} (${columns.join(', ')}) VALUES (${placeholders.join(', ')})`;
    const connection = getPoolConnection(staffUser, staffPassword);
   
    try {
        return await connection.execute(sql, values);
    } finally {
        if (connection !== pool) {
            await connection.end();
        }
    }
}

async function searchRecords(tableName, criteria={}, staffUser, staffPassword) {
    const allowedColumns = allowSearch[tableName];
    if (!allowedColumns) {
        throw new Error(`Searching records for this table is not allowed.`);
    }

    const conditions = [];
    const values = [];

    for (const column of allowedColumns) {
        if (criteria[column] !== undefined) {
            conditions.push(`${column} = ?`);
            values.push(criteria[column]);
        }
    }

    if (conditions.length === 0) {
        throw new Error(`No valid criteria provided.`);
    }

    const sql = `SELECT ${allowedColumns.join(', ')} FROM ${tableName} WHERE ${conditions.join(' AND ')}`;
    const connection = getPoolConnection(staffUser, staffPassword);

    try {
        return await connection.execute(sql, values);
    } finally {
        if (connection !== pool) {
            await connection.end();
        }
    }
}
module.exports = { addRecords, searchRecords };