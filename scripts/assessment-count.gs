// Google Apps Script for the "GCSE2MED site counts" spreadsheet. Keep it in its
// own spreadsheet, away from the leads: anyone with the web app link can call it.
// Deploy as a web app (execute as the owner, access: anyone) and give the website
// the /exec link as ASSESSMENT_COUNT_URL.

/**
 * Limits the script's permission to this one spreadsheet.
 * @OnlyCurrentDoc
 */

var TAB = 'Daily totals';
var AD_TAB = 'By ad';
var SUBJECTS = ['biology', 'chemistry', 'physics', 'maths'];
// A short label starting with a letter, so it can never be read as a formula.
var SOURCE = /^[A-Za-z][A-Za-z0-9 ()\/':-]{0,69}$/;

function setup() {
  tab(AD_TAB, 'Came from');
  return tab(TAB, 'Subject');
}

function tab(name, second) {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName(name) || book.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Date (UK)', second, 'Started', 'Finished']);
    sheet.getRange('A1:D1').setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function addOne(sheet, day, label, stage) {
  var rows = sheet.getDataRange().getDisplayValues();
  var row = 0;
  for (var i = rows.length - 1; i > 0; i--) {
    if (rows[i][0] === day && rows[i][1] === label) {
      row = i + 1;
      break;
    }
  }
  if (!row) {
    // The leading apostrophe keeps the date as text, so it matches next time.
    sheet.appendRow(["'" + day, label, 0, 0]);
    row = sheet.getLastRow();
  }
  var cell = sheet.getRange(row, stage === 'start' ? 3 : 4);
  cell.setValue(Number(cell.getValue()) + 1);
}

function doPost(e) {
  var data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply('ignored');
  }
  if (SUBJECTS.indexOf(data.subject) === -1 || (data.stage !== 'start' && data.stage !== 'finish')) {
    return reply('ignored');
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var day = Utilities.formatDate(new Date(), 'Europe/London', 'yyyy-MM-dd');
    var subject = data.subject.charAt(0).toUpperCase() + data.subject.slice(1);
    addOne(setup(), day, subject, data.stage);
    if (typeof data.source === 'string' && SOURCE.test(data.source)) {
      addOne(tab(AD_TAB, 'Came from'), day, data.source, data.stage);
    }
  } finally {
    lock.releaseLock();
  }
  return reply('counted');
}

function reply(text) {
  return ContentService.createTextOutput(text);
}
