/* BRF writer: Braille ASCII, fixed line width, fixed page depth, CRLF, form feed after every page. */
(function (global) {
  var MAP = {
    "0": " ", "1": "A", "12": "B", "14": "C", "145": "D", "15": "E", "124": "F", "1245": "G",
    "125": "H", "24": "I", "245": "J", "13": "K", "123": "L", "134": "M", "1345": "N", "135": "O",
    "1234": "P", "12345": "Q", "1235": "R", "234": "S", "2345": "T", "136": "U", "1236": "V",
    "2456": "W", "1346": "X", "13456": "Y", "1356": "Z", "356": "0", "2": "1", "23": "2", "25": "3",
    "256": "4", "26": "5", "235": "6", "2356": "7", "236": "8", "35": "9", "3": "'", "4": "@",
    "5": "\"", "6": ",", "16": "*", "12356": "(", "23456": ")", "34": "/", "36": "-", "346": "+",
    "45": "^", "46": ".", "56": ";", "156": ":", "1236": "V", "246": "[", "1246": "$", "1346": "X",
    "2346": "!", "12346": "&", "1256": "|", "1456": "?", "12456": "]", "13456": "Y", "123456": "=",
    "1234": "P", "12345": "Q", "2345": "T", "1235": "R"
  };

  function brfChar(dots) {
    if (dots === "0") return " ";
    return MAP[dots] || "?";
  }

  /* cells: array of dot strings. Returns the BRF text. */
  function build(cells, opts) {
    opts = opts || {};
    var cols = opts.cols || 40, rows = opts.rows || 25;
    var s = "", i;
    for (i = 0; i < cells.length; i++) s += (cells[i] === "0" ? " " : brfChar(cells[i]));

    var words = s.split(" "), lines = [], cur = "";
    for (i = 0; i < words.length; i++) {
      var w = words[i];
      if (!w) { if (!cur.length) cur = ""; continue; }
      if (!cur.length) cur = w;
      else if (cur.length + 1 + w.length <= cols) cur += " " + w;
      else { lines.push(cur); cur = w; }
      while (cur.length > cols) { lines.push(cur.slice(0, cols)); cur = cur.slice(cols); }
    }
    if (cur.length) lines.push(cur);
    if (!lines.length) lines.push("");

    var out = "", page = [], line, r, c;
    for (i = 0; i < lines.length; i++) {
      line = lines[i];
      while (line.length < cols) line += " ";
      page.push(line);
      if (page.length === rows) { out += page.join("\r\n") + "\r\n\f"; page = []; }
    }
    if (page.length) {
      while (page.length < rows) page.push(new Array(cols + 1).join(" "));
      out += page.join("\r\n") + "\r\n\f";
    }
    return out;
  }

  global.BRF = { build: build, map: MAP };
})(window);
