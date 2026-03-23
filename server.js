const express = require('express');
const cors = require('cors');
const { google } = require('googleapis');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Google Sheets setup
const auth = new google.auth.GoogleAuth({
    keyFile: 'credentials.json',
    scopes: ['https://www.googleapis.com/auth/spreadsheets']
});

const sheets = google.sheets({ version: 'v4', auth });

// Your Google Sheet ID (we'll create this next)
const SPREADSHEET_ID = 'your-spreadsheet-id-here';

// Initialize Google Sheets
async function initializeGoogleSheets() {
    try {
        // Create new spreadsheet
        const spreadsheet = await sheets.spreadsheets.create({
            resource: {
                properties: {
                    title: 'University Application Data'
                },
                sheets: [
                    { properties: { title: 'Users' } },
                    { properties: { title: 'Applications' } }
                ]
            }
        });

        const newSheetId = spreadsheet.data.spreadsheetId;
        console.log('✅ New Google Sheet created:', newSheetId);
        
        // Set up headers
        await sheets.spreadsheets.values.update({
            spreadsheetId: newSheetId,
            range: 'Users!A1',
            valueInputOption: 'RAW',
            resource: {
                values: [['Email', 'Password', 'Faculties', 'IELTS_Score', 'SAT_Score', 'Motivational_Letter', 'Certificates', 'Registration_Date']]
            }
        });

        await sheets.spreadsheets.values.update({
            spreadsheetId: newSheetId,
            range: 'Applications!A1',
            valueInputOption: 'RAW',
            resource: {
                values: [['Email', 'University_Name', 'University_Link', 'Status', 'Application_Date', 'Last_Updated', 'Notes']]
            }
        });

        return newSheetId;
    } catch (error) {
        console.error('❌ Error creating Google Sheet:', error);
        return null;
    }
}

// Save user to Google Sheets
app.post('/api/save-user', async (req, res) => {
    try {
        const { email, password, faculties, academicInfo } = req.body;

        const values = [
            [
                email,
                password,
                faculties.join(', '),
                academicInfo?.ielts || '',
                academicInfo?.sat || '',
                academicInfo?.motivationalLetter || '',
                academicInfo?.certificates || '',
                new Date().toISOString()
            ]
        ];

        await sheets.spreadsheets.values.append({
            spreadsheetId: SPREADSHEET_ID,
            range: 'Users!A:H',
            valueInputOption: 'RAW',
            resource: { values }
        });

        console.log(`✅ User ${email} saved to Google Sheets`);
        res.json({ success: true, message: 'User saved to Google Sheets' });
    } catch (error) {
        console.error('❌ Error saving user:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Save application to Google Sheets
app.post('/api/save-application', async (req, res) => {
    try {
        const { email, universityName, universityLink, status, date, notes } = req.body;

        const values = [
            [
                email,
                universityName,
                universityLink,
                status,
                date,
                new Date().toISOString().split('T')[0],
                notes || ''
            ]
        ];

        await sheets.spreadsheets.values.append({
            spreadsheetId: SPREADSHEET_ID,
            range: 'Applications!A:G',
            valueInputOption: 'RAW',
            resource: { values }
        });

        console.log(`✅ Application for ${universityName} saved for ${email}`);
        res.json({ success: true, message: 'Application saved to Google Sheets' });
    } catch (error) {
        console.error('❌ Error saving application:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get all data from Google Sheets
app.get('/api/get-all-data', async (req, res) => {
    try {
        const [usersResponse, appsResponse] = await Promise.all([
            sheets.spreadsheets.values.get({
                spreadsheetId: SPREADSHEET_ID,
                range: 'Users!A2:H'
            }),
            sheets.spreadsheets.values.get({
                spreadsheetId: SPREADSHEET_ID,
                range: 'Applications!A2:G'
            })
        ]);

        const users = usersResponse.data.values?.map(row => ({
            email: row[0],
            password: row[1],
            faculties: row[2] ? row[2].split(', ') : [],
            academicInfo: {
                ielts: row[3],
                sat: row[4],
                motivationalLetter: row[5],
                certificates: row[6]
            },
            registrationDate: row[7]
        })) || [];

        const applications = appsResponse.data.values?.map(row => ({
            email: row[0],
            universityName: row[1],
            universityLink: row[2],
            status: row[3],
            applicationDate: row[4],
            lastUpdated: row[5],
            notes: row[6]
        })) || [];

        res.json({ success: true, users, applications });
    } catch (error) {
        console.error('❌ Error getting data:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Initialize on startup
async function startServer() {
    let sheetId = SPREADSHEET_ID;
    
    if (sheetId === 'your-spreadsheet-id-here') {
        console.log('📊 Creating new Google Sheet...');
        sheetId = await initializeGoogleSheets();
        
        if (sheetId) {
            console.log('🔗 Your Google Sheet URL:');
            console.log(`https://docs.google.com/spreadsheets/d/${sheetId}/edit`);
            console.log('📋 Replace SPREADSHEET_ID in server.js with:', sheetId);
        }
    }

    app.listen(PORT, () => {
        console.log(`🚀 Server running at http://localhost:${PORT}`);
        console.log(`📊 Google Sheets integration ready!`);
    });
}

startServer();