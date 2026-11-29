// Web app URL from the Google Sheet (Deploy > Web app > Anyone).
// Leave blank until that address exists. Email delivery still runs.
window.HOLIDAY_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbwz2AxZ8iedP491AJyujQe5_ArbJGiVtj32KGuf7wf_c10L48oyGqeg71-ebYOLUmnC/exec';

window.recordHolidaySubmission = function recordHolidaySubmission(data) {
  const url = window.HOLIDAY_SHEETS_URL;
  if (!url) return;
  const frameId = 'holiday-sheet-frame';
  let frame = document.getElementById(frameId);
  if (!frame) {
    frame = document.createElement('iframe');
    frame.id = frameId;
    frame.name = frameId;
    frame.hidden = true;
    document.body.appendChild(frame);
  }
  const form = document.createElement('form');
  form.method = 'POST';
  form.action = url;
  form.target = frameId;
  const input = document.createElement('input');
  input.type = 'hidden';
  input.name = 'payload';
  input.value = JSON.stringify(data);
  form.appendChild(input);
  document.body.appendChild(form);
  form.submit();
  form.remove();
};
