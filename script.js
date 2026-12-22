food_list = [
  "Pilzgulasch",
  "Lasagne",
  "Sushi Bowl",
  "Brotzeit",
  "Tricolore Sandwich",
  "Döner Bowl",
  "Burrito Bowl",
  "Wraps",
  "Herbsteintopf",
  "Chili",
  "Summer Rolls",
  "Burger",
  "Fried Rice",
  "Ramen",
  "Peanut Nudeln",
  "Spaghetti Bolognese",
  "Curry",
  "Ofengemüse",
  "Ofenspitzkohl mit Couscous und Tofu",
  "Gnocchi Kürbis Auflauf",
  "Cheesy Kürbis mit eingelegten Zwiebeln",
  "Shakshuka",
  "Pizza Brötchen",
  "Pizza",
  "Blätterteig Rollen mit Feta & Hack",
  "Fetanudeln",
  "Camembert",
  "Persischer Reis mit Rosinen",
  "Käse Lauch Suppe",
  "Rote Beete Salat mit Bratlingen",
  "Dumplings",
  "Rote Beete Soße mit Nudeln",
  "Auberginen Curry mit Erdnuss",
  "Pfannkuchen",
  "Bäggersli",
  "Linsenbraten mit Bratensoße",
  "Butter Chicken mit Tofu",
  "Kürbis Pasta",
  "Couscoussalat",
  "Rote Bete Quinoa mit Joghurtdip",
  "Sushi",
  "Geschnetzeltes",
  "Quiche",
  "Palak Paneer",
  "Banh mi Sandwich",
  "Nudeln mit Tomatensoße und Tofu Bits",
  "Knuspriges Blumenkohl Popcorn",
  "Gefüllte Zucchini",
  "Spinatknödel mit Tomatensoße",
  "Pfannen Manti",
  "Kartoffel Brokkoli Gratin",
  "Süß saurer Tofu mit Gemüse und Reis",
  "Asia Nudelpfanne",
  "Ratatouille Eintopf",
  "Apple Baked Beans",
  "Süßkartoffel Spinatauflauf mit Fetakruste",
  "Linsensalat",
  "Salat süß sauer",
  "Persischer Gemüsepilaw"
]


function message(text) {
  document.getElementById("foodMessage").textContent = text;
}

function getRandNum() {
  return Math.floor(Math.random()*(food_list.length));
}

function feed() {
  x = getRandNum()
  if (food_list.length === 0) {
    message("Die Auswahl ist doch groß genug, entscheid dich endlich!");
  } else {
    message(food_list[x])
    food_list.splice(x, 1);
}
}