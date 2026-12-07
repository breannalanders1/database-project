require("dotenv").config();
const { pool } = require("./index.js");
const { addRecords, searchRecords } = require("./functions.js");

async function testFile() {

    //least privileged user (wford) allowed to search but denied add (segregation of duties example)
    try{
        const [rows] = await searchRecords( 
            "artist_releases",
            { artist_id: 3 },
            process.env.WFORD_USER,
            process.env.WFORD_PASSWORD
        );
        console.log("wford allowed search:", rows);
    } catch (err) {
        console.error("wford search error:", err.message);
    }
    
    try{
        await searchRecords( 
            "artist_contracts",
            { artist_id: 1 },
            process.env.WFORD_USER,
            process.env.WFORD_PASSWORD
        );
    } catch (err) {
        console.log("wford denied search:", err.message);
    }
    
    // smiller allowed to search but denied add (segregation of duties example)
    try{
        const [rows] = await searchRecords(
            "artist_contracts",
            { artist_id: 2 },
            process.env.SMILLER_USER,
            process.env.SMILLER_PASSWORD
        );
        console.log("smiller allowed search:", rows);
    } catch (err) {
        console.log("smiller search error:", err.message);
    }

    try {
        await addRecords(
            "artist_contracts",
            { artist_id: 5, 
                artist_type: "Producer", 
                start_date: "2020-07-01", 
                royalty_rate: 13.0 },
            process.env.SMILLER_USER,
            process.env.SMILLER_PASSWORD
        );
    } catch (err) {
        console.log("smiller denied add:", err.message);
    }

  // jreilly allowed to search but denied add (segregation of duties example)
  try{
    const[result] = await searchRecords(
        "artist_releases",
        { artist_id: 1 },
        process.env.JREILLY_USER,
        process.env.JREILLY_PASSWORD
    );
    console.log("jreilly allowed search:", result);
  } catch (err) {
    console.log("jreilly search error:", err.message);
  }

  try{
    const [result] = await addRecords(
        "artist_releases",
        {
            artist_id: 4,
            song_title: "Soap",
            release_date: "2026-11-15"
        },
        process.env.JREILLY_USER,
        process.env.JREILLY_PASSWORD
    );
    console.log("jreilly allowed add:", result);
  } catch (err) {
    console.log("jreilly denied add:", err.message);
  }
  
  // snguyen allowed search but cannot add (segregation of duties example)
  try{
    const [rows] = await addRecords(
        "incident_reports",
        {   release_id:1,
            incident_type: "Engineering Issue",
            reported_by: "snguyen",
            source_type: "Internal",
            incident_status: "Open" },
        process.env.SNGUYEN_USER,
        process.env.SNGUYEN_PASSWORD
    );
    console.log("snguyen allowed add:", rows);
  } catch (err) {
    console.log("snguyen add error:", err.message);
  }

  try{
    const [rows] = await searchRecords(
        "bcj_company_staff",
        {
           salary: 100000
        },
        process.env.SNGUYEN_USER,
        process.env.SNGUYEN_PASSWORD
    );
    console.log("snguyen allowed search", rows);
  } catch (err) {
    console.log("snguyen denied search:", err.message);
  }

  // jthomas allowed to add but cannot search (segregation of duties example)
  try{
    const[result] = await addRecords(
        "artist_releases",
        {
            artist_id: 2,
            song_title: "Cosa Guapa",
            release_date: "2026-12-09",
        },
        process.env.JTHOMAS_USER,
        process.env.JTHOMAS_PASSWORD
    );
    console.log("jthomas allowed add:", result);
  } catch (err) {
    console.log("jthomas add error:", err.message);
  }

  try{
    const [rows] = await searchRecords(
        "artist_releases",
        { artist_id: 2 },
        process.env.JTHOMAS_USER,
        process.env.JTHOMAS_PASSWORD
    );
    console.log("jthomas search rows:", rows);
  } catch (err) {
    console.log("jthomas denied search:", err.message);
  }

  await pool.end();
}

testFile();