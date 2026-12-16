// Google Apps Script for the "GCSE2MED site counts" spreadsheet. Keep it in its
// own spreadsheet, away from the leads: anyone with the web app link can call it.
// Deploy as a web app (execute as the owner, access: anyone) and give the website
// the /exec link as ASSESSMENT_COUNT_URL.
//
// Three tabs, all filled in by the website:
//   Daily totals   one row per day and subject: assessments started and finished
//   By ad          one row per day and "came from" label: assessments started and finished
//   Consultations  one row per day and "came from" label: times the request form was
//                  opened and requests sent

/**
 * Limits the script's permission to this one spreadsheet.
 * @OnlyCurrentDoc
 */

var TAB = 'Daily totals';
var AD_TAB = 'By ad';
var CONSULT_TAB = 'Consultations';
// One row per day and free resource: times it was opened (flashcards, question
// generator) and downloaded (PDFs). Added with the home page refresh: paste this
// script over the old one and deploy a new version for it to take effect.
var RESOURCE_TAB = 'Resources';
var RESOURCE = /^[a-z0-9-]{3,60}$/;
var SUBJECTS = ['biology', 'chemistry', 'physics', 'maths'];
// A short label starting with a letter, so it can never be read as a formula.
var SOURCE = /^[A-Za-z][A-Za-z0-9 ()\/':-]{0,69}$/;

function setup() {
  tab(AD_TAB, 'Came from', 'Started', 'Finished');
  return tab(TAB, 'Subject', 'Started', 'Finished');
}

function setupConsultations() {
  return tab(CONSULT_TAB, 'Came from', 'Opened the form', 'Sent a request');
}

function tab(name, second, third, fourth) {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName(name) || book.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Date (UK)', second, third, fourth]);
    sheet.getRange('A1:D1').setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Adds one to the first (column C) or second (column D) count of the day's row for this label.
function addOne(sheet, day, label, first) {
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
  var cell = sheet.getRange(row, first ? 3 : 4);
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
  var resource = typeof data.subject === 'string' && RESOURCE.test(data.subject) && (data.stage === 'resource-open' || data.stage === 'resource-download');
  if (!consultation && !assessment && !resource) return reply('ignored');
  var source = typeof data.source === 'string' && SOURCE.test(data.source) ? data.source : null;

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var day = Utilities.formatDate(new Date(), 'Europe/London', 'yyyy-MM-dd');
    if (resource) {
      addOne(tab(RESOURCE_TAB, 'Resource', 'Opened', 'Downloaded'), day, data.subject, data.stage === 'resource-open');
    } else if (consultation) {
      addOne(setupConsultations(), day, source || 'Unknown', data.stage === 'consult-open');
    } else {
      var subject = data.subject.charAt(0).toUpperCase() + data.subject.slice(1);
      addOne(setup(), day, subject, data.stage === 'start');
      if (source) addOne(tab(AD_TAB, 'Came from', 'Started', 'Finished'), day, source, data.stage === 'start');
    }
  } finally {
    lock.releaseLock();
  }
  return reply('counted');
}

function reply(text) {
  return ContentService.createTextOutput(text);
}
