var books = [
    { t: "When Rain Clouds Gather", a: "Bessie Head", c: "Fiction", p: 185, bg: "#2f6fa8" },
    { t: "Maru", a: "Bessie Head", c: "Fiction", p: 170, bg: "#11202e" },
    { t: "The No. 1 Ladies' Detective Agency", a: "Alexander McCall Smith", c: "Mystery", p: 210, bg: "#5b9bd5", dark: true },
    { t: "Far and Beyond", a: "Unity Dow", c: "Fiction", p: 195, bg: "#1c3b57" },
    { t: "Born a Crime", a: "Trevor Noah", c: "Memoir", p: 240, bg: "#3b3b3b" },
    { t: "Atomic Habits", a: "James Clear", c: "Self-help", p: 260, bg: "#2f6fa8" },
    { t: "Python Crash Course", a: "Eric Matthes", c: "Tech", p: 520, bg: "#11202e" },
    { t: "Storytelling with Data", a: "Cole Nussbaumer Knaflic", c: "Tech", p: 480, bg: "#5b9bd5", dark: true }
  ];
  var cats = ["All"].concat(books.map(function (b) { return b.c; }).filter(function (c, i, arr) { return arr.indexOf(c) === i; }));
  var current = "All";
  var grid = document.getElementById("grid");
  var chips = document.getElementById("chips");

  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }

  function render() {
    grid.innerHTML = books
      .filter(function (b) { return current === "All" || b.c === current; })
      .map(function (b) {
        return '<article class="book"><div class="cover" style="background:' + b.bg + (b.dark ? ';color:#08243c' : '') + '">' +
          '<b>' + esc(b.t) + '</b><span>' + esc(b.a) + '</span></div>' +
          '<div class="info"><span class="cat">' + esc(b.c) + '</span><span>' + esc(b.t) + '</span>' +
          '<span class="price">P' + b.p + '</span></div></article>';
      }).join("");
    chips.innerHTML = cats.map(function (c) {
      return '<button class="chip" type="button" data-c="' + c + '" aria-pressed="' + (c === current) + '">' + c + '</button>';
    }).join("");
  }
  chips.addEventListener("click", function (e) {
    var c = e.target.getAttribute && e.target.getAttribute("data-c");
    if (c) { current = c; render(); }
  });
  render();
