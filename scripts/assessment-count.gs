// Google Apps Script for the "GCSE2MED site counts" spreadsheet. Keep it in its
// own spreadsheet, away from the leads: anyone with the web app link can call it.
// Deploy as a web app (execute as the owner, access: anyone) and give the website
// the /exec link as ASSESSMENT_COUNT_URL.
//
// Four tabs, all filled in by the website:
//   Daily totals   one row per day and subject: assessments started and finished
//   By ad          one row per day and "came from" label: assessments started and finished
//   Consultations  one row per day and "came from" label: times the request form was
//                  opened and requests sent
//   Resources      one row per day and free resource: times it was opened, downloaded,
//                  and "Speak to the team" was pressed beside it. A blank cell means
//                  nothing was counted, or the website does not count that yet
//
// After changing this file, paste it over the old script and deploy a new version.
// Until then the old script ignores the resource counts.

/**
 * Limits the script's permission to this one spreadsheet.
 * @OnlyCurrentDoc
 */

var TAB = 'Daily totals';
var AD_TAB = 'By ad';
var CONSULT_TAB = 'Consultations';
var RESOURCE_TAB = 'Resources';
var SUBJECTS = ['biology', 'chemistry', 'physics', 'maths'];
var RESOURCE = /^[a-z][a-z0-9-]{2,59}$/;
var RESOURCE_COLUMNS = { 'resource-open': 3, 'resource-download': 4, 'resource-call': 5 };
// A short label starting with a letter, so it can never be read as a formula.
var SOURCE = /^[A-Za-z][A-Za-z0-9 ()\/':-]{0,69}$/;

function setup() {
  tab(AD_TAB, ['Came from', 'Started', 'Finished']);
  return tab(TAB, ['Subject', 'Started', 'Finished']);
}

function setupConsultations() {
  return tab(CONSULT_TAB, ['Came from', 'Opened the form', 'Sent a request']);
}

function setupResources() {
  return tab(RESOURCE_TAB, ['Resource', 'Opened', 'Downloaded', 'Pressed Speak to the team']);
}

function tab(name, headings) {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName(name) || book.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    var header = ['Date (UK)'].concat(headings);
    sheet.appendRow(header);
    sheet.getRange(1, 1, 1, header.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Adds one to a count (column C onwards) in the day's row for this label.
function addOne(sheet, day, label, column) {
  var rows = sheet.getDataRange().getDisplayValues();
  var row = 0;
  for (var i = rows.length - 1; i > 0; i--) {
    if (rows[i][0] === day && rows[i][1] === label) {
      row = i + 1;
      break;
    }
  }
  if (!row) {
    var zeros = [];
    for (var c = 2; c < rows[0].length; c++) zeros.push(sheet.getName() === RESOURCE_TAB ? '' : 0);
    // The leading apostrophe keeps the date as text, so it matches next time.
    sheet.appendRow(["'" + day, label].concat(zeros));
    row = sheet.getLastRow();
  }
  var cell = sheet.getRange(row, column);
  cell.setValue(Number(cell.getValue()) + 1);
}

function doPost(e) {
  var data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply('ignored');
  }
  var consultation = data.stage === 'consult-open' || data.stage === 'consult-sent';
  var assessment = SUBJECTS.indexOf(data.subject) !== -1 && (data.stage === 'start' || data.stage === 'finish');
  var resource = RESOURCE_COLUMNS.hasOwnProperty(data.stage) && typeof data.subject === 'string' && RESOURCE.test(data.subject);
  if (!consultation && !assessment && !resource) return reply('ignored');
  var source = typeof data.source === 'string' && SOURCE.test(data.source) ? data.source : null;

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var day = Utilities.formatDate(new Date(), 'Europe/London', 'yyyy-MM-dd');
    if (resource) {
      addOne(setupResources(), day, data.subject, RESOURCE_COLUMNS[data.stage]);
    } else if (consultation) {
      addOne(setupConsultations(), day, source || 'Unknown', data.stage === 'consult-open' ? 3 : 4);
    } else {
      var subject = data.subject.charAt(0).toUpperCase() + data.subject.slice(1);
      var column = data.stage === 'start' ? 3 : 4;
      addOne(setup(), day, subject, column);
      if (source) addOne(tab(AD_TAB, ['Came from', 'Started', 'Finished']), day, source, column);
    }
  } finally {
    lock.releaseLock();
  }
  return reply('counted');
}

function reply(text) {
  return ContentService.createTextOutput(text);
}
