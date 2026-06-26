/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Inquiry, Quote } from '../types';

// Helper to convert plain string email to base64url encoded MIME email for Gmail API
function makeMimeEmail(to: string, fromName: string, subject: string, htmlMessage: string) {
  const boundary = 'foo_bar_baz';
  const mailLines = [
    `To: ${to}`,
    `Subject: =?utf-8?B?${btoa(unescape(encodeURIComponent(subject)))}?=`,
    'MIME-Version: 1.0',
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    '',
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: base64',
    '',
    btoa(unescape(encodeURIComponent('Please view this email in HTML mode.'))),
    '',
    `--${boundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    'Content-Transfer-Encoding: base64',
    '',
    btoa(unescape(encodeURIComponent(htmlMessage))),
    `--${boundary}--`
  ];
  return mailLines.join('\r\n');
}

/**
 * Automatically find or create a Leads Google Spreadsheet and append a lead row.
 */
export async function appendInquiryToGoogleSheet(
  accessToken: string,
  inquiry: Inquiry
): Promise<string> {
  if (!accessToken) throw new Error('Google OAuth token is required to sync to Sheets');

  let spreadsheetId = localStorage.getItem('classic_alu_sheets_id');

  // If no spreadsheet ID exists, let's create a new one
  if (!spreadsheetId) {
    try {
      const createResponse = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`
        },
        body: JSON.stringify({
          properties: {
            title: 'Classic Aluminium Fabrication - Leads & Quotes'
          },
          sheets: [
            {
              properties: {
                title: 'Leads'
              }
            },
            {
              properties: {
                title: 'Quotations'
              }
            }
          ]
        })
      });

      if (!createResponse.ok) {
        throw new Error('Failed to create sheet');
      }

      const sheetData = await createResponse.json();
      spreadsheetId = sheetData.spreadsheetId;
      if (spreadsheetId) {
        localStorage.setItem('classic_alu_sheets_id', spreadsheetId);

        // Add headers to 'Leads' sheet
        await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Leads!A1:H1?valueInputOption=USER_ENTERED`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`
          },
          body: JSON.stringify({
            range: 'Leads!A1:H1',
            majorDimension: 'ROWS',
            values: [['Timestamp', 'Customer Name', 'Phone Number', 'Email Address', 'Project Type', 'Budget (INR)', 'Site Address', 'Message']]
          })
        });

        // Add headers to 'Quotations' sheet
        await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Quotations!A1:G1?valueInputOption=USER_ENTERED`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`
          },
          body: JSON.stringify({
            range: 'Quotations!A1:G1',
            majorDimension: 'ROWS',
            values: [['Quote ID', 'Date', 'Customer Name', 'Phone Number', 'Email', 'Address', 'Total Amount (INR)']]
          })
        });
      }
    } catch (err) {
      console.error('Error creating Google Sheet:', err);
      throw err;
    }
  }

  // Append lead row to 'Leads' sheet
  const rowValues = [
    [
      inquiry.timestamp,
      inquiry.name,
      inquiry.phone,
      inquiry.email || 'N/A',
      inquiry.projectType,
      inquiry.budget || 'N/A',
      inquiry.address,
      inquiry.message || 'N/A'
    ]
  ];

  const appendResponse = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Leads!A1:append?valueInputOption=USER_ENTERED`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`
      },
      body: JSON.stringify({
        range: 'Leads!A1',
        majorDimension: 'ROWS',
        values: rowValues
      })
    }
  );

  if (!appendResponse.ok) {
    throw new Error('Failed to append row to Google Sheet');
  }

  return spreadsheetId || '';
}

/**
 * Append quotation to Google Sheets
 */
export async function appendQuoteToGoogleSheet(
  accessToken: string,
  quote: Quote
): Promise<string> {
  if (!accessToken) throw new Error('Google OAuth token is required to sync to Sheets');

  const spreadsheetId = localStorage.getItem('classic_alu_sheets_id');
  if (!spreadsheetId) {
    // If sheet doesn't exist, call inquiry sync first to provision the sheets, then retry
    return '';
  }

  const rowValues = [
    [
      quote.id,
      quote.date,
      quote.customerName,
      quote.customerPhone,
      quote.customerEmail,
      quote.customerAddress,
      quote.finalAmount
    ]
  ];

  await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Quotations!A1:append?valueInputOption=USER_ENTERED`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`
      },
      body: JSON.stringify({
        range: 'Quotations!A1',
        majorDimension: 'ROWS',
        values: rowValues
      })
    }
  );

  return spreadsheetId;
}

/**
 * Send an elegant HTML email using the Gmail Send API
 */
export async function sendGmailNotification(
  accessToken: string,
  recipientEmail: string,
  subject: string,
  htmlContent: string
): Promise<boolean> {
  if (!accessToken) throw new Error('Google OAuth token is required to send emails');

  const rawMime = makeMimeEmail(recipientEmail, 'Classic Aluminium', subject, htmlContent);
  // Base64URL encode
  const base64Mime = btoa(unescape(encodeURIComponent(rawMime)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  const response = await fetch('https://gmail.googleapis.com/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`
    },
    body: JSON.stringify({
      raw: base64Mime
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    console.error('Gmail send error response:', errText);
    throw new Error('Failed to send email via Gmail API');
  }

  return true;
}

/**
 * Create a Site Visit event on the user's Google Calendar
 */
export async function scheduleGoogleCalendarEvent(
  accessToken: string,
  eventData: {
    summary: string;
    description: string;
    location: string;
    startDate: string; // YYYY-MM-DD
    startTime: string; // HH:MM
  }
): Promise<string> {
  if (!accessToken) throw new Error('Google OAuth token is required to write to Calendar');

  // Construct RFC3339 datetime
  const startDateTime = `${eventData.startDate}T${eventData.startTime}:00`;
  
  // End time is 1 hour after start time by default
  const startHour = parseInt(eventData.startTime.split(':')[0]);
  const endHour = (startHour + 1) % 24;
  const endHourStr = endHour.toString().padStart(2, '0');
  const endDateTime = `${eventData.startDate}T${endHourStr}:${eventData.startTime.split(':')[1] || '00'}:00`;

  // Get user's timezone (or default to Asia/Kolkata)
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata';

  const body = {
    summary: eventData.summary,
    description: eventData.description,
    location: eventData.location,
    start: {
      dateTime: startDateTime,
      timeZone: timeZone
    },
    end: {
      dateTime: endDateTime,
      timeZone: timeZone
    },
    reminders: {
      useDefault: false,
      overrides: [
        { method: 'popup', minutes: 30 },
        { method: 'email', minutes: 120 }
      ]
    }
  };

  const response = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const errText = await response.text();
    console.error('Google Calendar error response:', errText);
    throw new Error('Failed to create calendar event');
  }

  const result = await response.json();
  return result.id;
}
