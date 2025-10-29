"use strict";

window.addEventListener("load", initApp);

function initApp() {
  console.log("Movie App kører! 🎬");
  // Her skal vi tilføje den nye kode med arrays// Opret array af filmtitler
  // Array med tekst (strings)
  const titles = ["The Matrix", "Inception", "Interstellar"];

  // Array med tal (numbers)
  const years = [1999, 2010, 2014];
  const ratings = [8.7, 8.8, 8.6];

  // Array med true/false (booleans)
  const isFavorite = [true, false, true];

  // Array med blandet indhold
  const movieInfo = ["The Matrix", 1999, 8.7, true];

  // Vis alle arrays
  console.log("Titler:", titles);
  console.log("Årstal:", years);
  console.log("Ratings:", ratings);
  console.log("Favoritter:", isFavorite);
  console.log("Blandet info:", movieInfo);

  // Beregn gennemsnit af ratings
  const sum = ratings[0] + ratings[1] + ratings[2];
  const average = sum / ratings.length;
  console.log("Gennemsnitlig rating:", average);

  // Find længden af listen
  console.log("Antal film i listen:", titles.length);
  console.log("Sidste film (smart måde):", titles[titles.length - 1]);

  // Tilføj flere på én gang
  titles.push("Pulp Fiction", "Goodfellas");
  console.log("Efter flere tilføjelser:", titles);
}
