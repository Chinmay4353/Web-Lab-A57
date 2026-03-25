var input = document.getElementById("searchInput");
var results = document.getElementById("results");

// Local data with programming languages and countries
var items = [
  "JavaScript", "Python", "Java", "PHP", "Ruby", "C++", "C#", "Swift", "Kotlin", "TypeScript",
  "USA", "India", "Canada", "UK", "Australia", "Germany", "France", "Japan", "Brazil", "Mexico"
];

function render(list) {
  if (!list.length) {
    results.innerHTML = "<li>No matching results. Try: JavaScript, Python, India, USA</li>";
    return;
  }

  results.innerHTML = list.map(function(item) {
    return "<li>" + item + "</li>";
  }).join("");
}

// Show all items initially
render(items);

input.addEventListener("input", function () {
  var query = input.value.trim().toLowerCase();
  
  if (query === "") {
    render(items);
    return;
  }
  
  var filtered = items.filter(function(item) {
    return item.toLowerCase().includes(query);
  });
  
  render(filtered);
});