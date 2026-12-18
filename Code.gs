// =========================================================================
// Google Apps Script - Database Kopi Senja (2 Sheet: Acara & Online)
// =========================================================================
// Petunjuk:
// 1. Buat 1 Google Spreadsheet baru bernama "Database Kopi Senja".
// 2. Buat 2 tab sheet di bagian bawah:
//    - Tab 1 beri nama: PemesananAcara
//      Baris 1 (Header): timestamp | nama_lengkap | jenis_acara | tanggal_acara | jumlah_tamu | nomor_whatsapp
//    - Tab 2 beri nama: PemesananOnline
//      Baris 1 (Header): timestamp | nama_lengkap | pilihan_menu | jumlah | metode_pengambilan | nomor_whatsapp
// 3. Klik Extensions > Apps Script, hapus kode lama, paste kode ini.
// 4. Klik Save, pilih fungsi "initialSetup", lalu klik Run (izinkan akses).
// 5. Klik Deploy > New deployment > Web app > Who has access: Anyone > Deploy.
// 6. Salin URL Web app ke variabel scriptURL di file scripts.js.

var scriptProp = PropertiesService.getScriptProperties();

function initialSetup() {
  var activeSpreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  scriptProp.setProperty('key', activeSpreadsheet.getId());
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var doc = SpreadsheetApp.openById(scriptProp.getProperty('key'));
    var formType = e.parameter.form_type;
    var sheetName = (formType === 'online') ? 'PemesananOnline' : 'PemesananAcara';
    var sheet = doc.getSheetByName(sheetName);

    if (!sheet) {
      return ContentService
        .createTextOutput(JSON.stringify({ result: 'error', error: 'Sheet tidak ditemukan: ' + sheetName }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    var nextRow = sheet.getLastRow() + 1;

    var newRow = headers.map(function(header) {
      return header === 'timestamp' ? new Date() : (e.parameter[header] || '');
    });

    sheet.getRange(nextRow, 1, 1, newRow.length).setValues([newRow]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success', row: nextRow, sheet: sheetName }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
