//Targil1
var div = document.getElementById("aElement");
var aEl = document.createElement("a");
aEl.setAttribute("href", "http://www.google.com");
aEl.innerHTML = "Google";
div.appendChild(aEl);

//Targil2
var div = document.getElementById("aElement");
var img = document.createElement("img");
img.setAttribute("src", "img/1.png");
img.setAttribute("width", "100px");
img.setAttribute("height", "100px");
div.appendChild(img);

//Targil3
var div = document.getElementById("aElement");
var table = document.createElement("table");
var row = document.createElement("tr");
var cell = document.createElement("td");
var cell2 = document.createElement("td");
var link = document.createElement("a");
var img = document.createElement("img");
table.setAttribute("border", "1");
link.setAttribute("href", "http://www.google.com");
link.innerHTML = "Google";
img.setAttribute("src", "img/1.png");
img.setAttribute("width", "100px");
img.setAttribute("height", "100px");
cell.appendChild(link);
cell2.appendChild(img);
row.appendChild(cell);
row.appendChild(cell2);
table.appendChild(row);
div.appendChild(table);

//Targil4, Targil5, Targil6, Targil7
var div = document.getElementById("aElement");
var table = document.createElement("table");
table.setAttribute("border", "1");

var numRows = parseInt(prompt("Enter the number of rows"), 10);

for (var i = 1; i <= numRows; i++) {
  var row = document.createElement("tr");

  if (i % 2 === 0) {
    row.setAttribute("bgcolor", "cyan");
  }

  var cellImg = document.createElement("td");
  var img = document.createElement("img");
  img.setAttribute("src", "img/" + i + ".png");
  img.setAttribute("width", "100px");
  img.setAttribute("height", "100px");
  cellImg.appendChild(img);

  var cellLink = document.createElement("td");
  var link = document.createElement("a");
  link.setAttribute("href", i + ".html");
  link.innerHTML = "page " + i;
  cellLink.appendChild(link);

  row.appendChild(cellImg);
  row.appendChild(cellLink);
  table.appendChild(row);
}
div.appendChild(table);
<<<<<<< HEAD
//End
=======
>>>>>>> de549b429664160333f1593f34a1409e4c68f732
