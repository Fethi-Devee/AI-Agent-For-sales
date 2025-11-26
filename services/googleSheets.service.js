// src/services/googleSheets.service.js
import { google } from "googleapis";
import env from "../config/env.js";

export async function appendOrderToSheet(order) {
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: env.GOOGLE_CLIENT_EMAIL,
      private_key: env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });

  await sheets.spreadsheets.values.append({
    spreadsheetId: env.GOOGLE_SHEET_ID,
    range: "Orders!A1",
    valueInputOption: "USER_ENTERED",
    resource: {
      values: [[
        new Date().toISOString(),
        order.product,
        order.quantity,
        order.customerName,
        order.phone,
        order.address
      ]]
    }
  });
}
