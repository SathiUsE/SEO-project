(function () {
  var STYLE_ID = "site-search-style";
  var HIGHLIGHT_CLASS = "site-search-hit";
  var CURRENT_CLASS = "site-search-hit-current";

  function ensureStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent =
      "." + HIGHLIGHT_CLASS + "{" +
      "background:#ffe566;" +
      "color:#111;" +
      "padding:0 2px;" +
      "border-radius:2px;" +
      "}" +
      "." + CURRENT_CLASS + "{" +
      "background:orange;" +
      "outline:2px solid purple;" +
      "}" +
      "#search-result-count{" +
      "display:block;" +
      "font-size:12px;" +
      "color:white;" +
      "margin-top:4px;" +
      "font-weight:normal;" +
      "}";
    document.head.appendChild(style);
  }

  function clearHighlights() {
    var marks = document.querySelectorAll("mark." + HIGHLIGHT_CLASS);
    marks.forEach(function (mark) {
      var parent = mark.parentNode;
      if (!parent) return;
      parent.replaceChild(document.createTextNode(mark.textContent), mark);
      parent.normalize();
    });
  }

  function isSkippable(node) {
    if (!node || !node.parentElement) return true;
    var tag = node.parentElement.closest(
      "script, style, noscript, textarea, input, select, option, .menu, #search-result-count"
    );
    return !!tag;
  }

  function getSearchableRoots() {
    // Search page content below the top navbar table
    var tables = document.querySelectorAll("body > table");
    var roots = [];
    if (tables.length) {
      var next = tables[0].nextSibling;
      while (next) {
        if (next.nodeType === 1) roots.push(next);
        next = next.nextSibling;
      }
    }
    // Fallback: whole body if structure differs
    if (!roots.length) roots.push(document.body);
    return roots;
  }

  function collectTextNodes(root) {
    var nodes = [];
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue || !node.nodeValue.trim()) {
          return NodeFilter.FILTER_REJECT;
        }
        if (isSkippable(node)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    var current;
    while ((current = walker.nextNode())) {
      nodes.push(current);
    }
    return nodes;
  }

  function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function highlightInNode(textNode, regex) {
    var text = textNode.nodeValue;
    var match;
    var lastIndex = 0;
    var frag = document.createDocumentFragment();
    var count = 0;

    regex.lastIndex = 0;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        frag.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      var mark = document.createElement("mark");
      mark.className = HIGHLIGHT_CLASS;
      mark.textContent = match[0];
      frag.appendChild(mark);
      count += 1;
      lastIndex = match.index + match[0].length;
      if (match[0].length === 0) {
        regex.lastIndex += 1;
      }
    }

    if (!count) return 0;

    if (lastIndex < text.length) {
      frag.appendChild(document.createTextNode(text.slice(lastIndex)));
    }

    textNode.parentNode.replaceChild(frag, textNode);
    return count;
  }

  function updateCountLabel(input, total) {
    var wrap = input.parentElement;
    if (!wrap) return;
    var label = document.getElementById("search-result-count");
    if (!label) {
      label = document.createElement("span");
      label.id = "search-result-count";
      wrap.appendChild(label);
    }
    if (!input.value.trim()) {
      label.textContent = "";
      return;
    }
    if (total === 0) {
      label.textContent = "No matches found";
    } else if (total === 1) {
      label.textContent = "1 match found";
    } else {
      label.textContent = total + " matches found";
    }
  }

  function runSearch(query) {
    ensureStyles();
    clearHighlights();

    var q = (query || "").trim();
    var input = document.getElementById("search");
    if (!q) {
      updateCountLabel(input, 0);
      return;
    }

    var regex = new RegExp(escapeRegExp(q), "gi");
    var total = 0;
    var roots = getSearchableRoots();

    roots.forEach(function (root) {
      collectTextNodes(root).forEach(function (node) {
        total += highlightInNode(node, regex);
      });
    });

    updateCountLabel(input, total);

    var first = document.querySelector("mark." + HIGHLIGHT_CLASS);
    if (first) {
      first.classList.add(CURRENT_CLASS);
      first.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function init() {
    var input = document.getElementById("search");
    if (!input) return;

    ensureStyles();

    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        runSearch(input.value);
      }
    });

    // Also search when user stops typing
    var timer = null;
    input.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        runSearch(input.value);
      }, 350);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
