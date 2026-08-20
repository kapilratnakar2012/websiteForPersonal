const N8N_NEW_ENQUIRY_WEBHOOK = '';
const OWNER_MOBILE = '918826634561';
const OWNER_MOBILE_DISPLAY = '+91 88266 34561';

function normalizePhone(value) {
  if (!value) return '';
  return String(value).replace(/[^\d]/g, '');
}

function doPost(event) {
  const sheet = SpreadsheetApp.openById('1knP8Xs6qJZ7XIsA8IWhIvrgN9xtx1PftGzOHqmArp7Y').getSheetByName('Client Data');
  const data = JSON.parse(event.postData.contents);
  const submittedAt = new Date();
  const normalizedPhone = normalizePhone(data.phone);
  const customer = {
    ...data,
    phone: normalizedPhone,
    submittedAt: submittedAt.toISOString(),
  };

  sheet.appendRow([
    submittedAt,
    data.name || '',
    data.email || '',
    normalizedPhone ? "'" + normalizedPhone : '',
    data.company || '',
    data.service || '',
    data.contactMethod || '',
    data.date || '',
    data.time || '',
    data.details || '',
  ]);

  if (N8N_NEW_ENQUIRY_WEBHOOK) {
    try {
      UrlFetchApp.fetch(N8N_NEW_ENQUIRY_WEBHOOK, {
        method: 'post',
        contentType: 'application/json',
        payload: JSON.stringify({
          event: 'new_enquiry',
          submittedAt: submittedAt.toISOString(),
          ownerMobile: OWNER_MOBILE,
          ownerMobileDisplay: OWNER_MOBILE_DISPLAY,
          customer,
        }),
        muteHttpExceptions: true,
      });
    } catch (notificationError) {
      console.error(`n8n notification failed: ${notificationError}`);
    }
  }

  return ContentService
    .createTextOutput(JSON.stringify({ success: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
