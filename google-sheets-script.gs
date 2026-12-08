// Google Apps Script — Paste into Extensions -> Apps Script in your Google Sheet
// Sheet tab name: "Reviews" (or defaults to the first sheet if not found)
// Headers in Row 1: id | createdAt | name | area | carType | rating | quote

// Set the email address where instant review notifications should be sent:
var NOTIFY_EMAIL = 'fastdriveeetraining@gmail.com';

function getTargetSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Reviews') || ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['id', 'createdAt', 'name', 'area', 'carType', 'rating', 'quote']);
  }
  return sheet;
}

function doGet() {
  try {
    var sheet = getTargetSheet();
    var values = sheet.getDataRange().getValues();
    var reviews = [];

    for (var i = 1; i < values.length; i++) {
      var row = values[i];
      if (!row[2] || !row[6]) continue;
      reviews.push({
        id: row[0] || i,
        createdAt: Number(row[1]) || 0,
        name: String(row[2]),
        area: String(row[3] || 'Chennai'),
        carType: String(row[4] || 'Manual'),
        rating: Number(row[5]) || 5,
        quote: String(row[6]),
      });
    }

    reviews.reverse();

    return ContentService.createTextOutput(JSON.stringify({ ok: true, reviews: reviews }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  try {
    var sheet = getTargetSheet();
    var body = JSON.parse(e.postData.contents);

    var id = body.id || Date.now();
    var createdAt = body.createdAt || Date.now();
    var name = String(body.name || '').trim();
    var area = String(body.area || 'Chennai').trim();
    var carType = String(body.carType || 'Manual').trim();
    var rating = Math.min(5, Math.max(1, Number(body.rating) || 5));
    var quote = String(body.quote || '').trim();

    if (!name || !quote) {
      return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'Missing fields' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    sheet.appendRow([id, createdAt, name, area, carType, rating, quote]);

    // Send instant email alert to your chosen email address
    if (NOTIFY_EMAIL) {
      try {
        MailApp.sendEmail({
          to: NOTIFY_EMAIL,
          subject: 'New Fastdriveee Review (' + rating + '/5) - ' + name,
          body:
            'A new review was posted on Fastdriveee:\n\n' +
            'Name: ' + name + '\n' +
            'Area: ' + area + '\n' +
            'Car Type: ' + carType + '\n' +
            'Rating: ' + rating + ' / 5\n' +
            'Review: "' + quote + '"\n',
        });
      } catch (mailErr) {
        // Sheet row is already saved even if mail quota/permission fails
      }
    }

    return ContentService.createTextOutput(
      JSON.stringify({
        ok: true,
        review: { id: id, createdAt: createdAt, name: name, area: area, carType: carType, rating: rating, quote: quote },
      })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
