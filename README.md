# KR / Automation

A responsive landing page for Kapil Ratnakar's AI automation services using n8n.

## Services

- WhatsApp bulk message campaigns and automated follow-ups
- AI agent workflows with knowledge bases and human handoff
- Lead capture, scoring, CRM updates, and notifications
- Call agent dashboards with summaries and action tracking

## Contact

- Email: [kapilratnakar2012@gmail.com](mailto:kapilratnakar2012@gmail.com)
- WhatsApp / phone: [+91 88266 34561](tel:+918826634561)

## Run Locally

Open `index.html` directly in a browser. No build step or package installation is required.

## Files

- `index.html` - Page structure and content
- `style.css` - Responsive layout, colors, typography, and animations
- `script.js` - Scroll reveal interactions
- `contact.html` - Project enquiry and appointment form
- `contact.js` - Form submission, email fallback, and Google Sheets hook
- `google-apps-script.gs` - Google Apps Script receiver for saving enquiries as sheet rows
- `n8n-new-enquiry-notification.json` - Importable n8n workflow for WhatsApp owner alerts

## Connect Google Sheets

Customer enquiry sheet: [KR Automation Customer Enquiries](https://docs.google.com/spreadsheets/d/1knP8Xs6qJZ7XIsA8IWhIvrgN9xtx1PftGzOHqmArp7Y/edit)

Use the `Sheet2` tab for the clean customer intake columns. It contains: `Submitted At`, `Name`, `Email`, `Phone`, `Company`, `Service`, `Contact Method`, `Preferred Date`, `Preferred Time`, and `Requirements`.

1. Create a Google Sheet and add a header row: `Submitted At`, `Name`, `Email`, `Phone`, `Company`, `Service`, `Contact Method`, `Preferred Date`, `Preferred Time`, `Requirements`.
2. Open **Extensions → Apps Script** in that sheet and paste the contents of `google-apps-script.gs`.
3. Deploy it as a **Web app**, allow access for anyone who has the link, and copy the deployment URL.
4. Paste that URL into `GOOGLE_SHEETS_ENDPOINT` at the top of `contact.js`.

Until the endpoint is added, form submissions open a pre-filled email to `kapilratnakar2012@gmail.com` so no enquiry is lost.

## Mobile New-Enquiry Alerts

The Apps Script appends the customer row first, then optionally sends the same enquiry to n8n. The notification recipient is configured as `+91 88266 34561`.

1. Import `n8n-new-enquiry-notification.json` into n8n.
2. Configure WhatsApp Cloud API credentials and create an approved template named `new_enquiry_alert` with body variables for customer name, service, and phone.
3. Activate the workflow and copy its production webhook URL.
4. Paste that URL into `N8N_NEW_ENQUIRY_WEBHOOK` in `google-apps-script.gs`.
5. Save and redeploy the Apps Script Web App so the notification code becomes live.

The sheet write is not blocked by an n8n notification failure, so enquiries remain stored even if WhatsApp is temporarily unavailable.
