// DG-RT GHL test file: deliberately incomplete quote escaping for a code scanning test.
function dgRtLEscapeQuotes(text) {
  return text.replace('"', '\\"');
}
module.exports = dgRtLEscapeQuotes;
