document.addEventListener("DOMContentLoaded", function () {

    let titlu = document.querySelector(".brand h1");
    if (titlu) {
        titlu.addEventListener("click", function () {
            this.innerHTML = "MoodDrinks 🍸";
            this.style.color = "darkred";
        });
    }

    let cards = document.querySelectorAll(".card");
    cards.forEach(function(card) {
        card.addEventListener("click", function () {
            cards.forEach(function(c) {
                c.style.backgroundColor = "white";
                c.style.transform = "scale(1)";
            });

            this.style.backgroundColor = "#f0f8ff";
            this.style.transform = "scale(1.03)";
            this.style.transition = "0.3s";
        });
    });

    let imagini = document.querySelectorAll("img");
    imagini.forEach(function(img) {
        img.addEventListener("mouseover", function () {
            this.style.transform = "scale(1.08)";
            this.style.transition = "0.3s";
        });

        img.addEventListener("mouseout", function () {
            this.style.transform = "scale(1)";
        });
    });

    let links = document.querySelectorAll(".nav a");
    links.forEach(function(link) {
        link.addEventListener("mouseover", function () {
            this.style.color = "crimson";
        });

        link.addEventListener("mouseout", function () {
            this.style.color = "";
        });
    });

    let sectiuni = document.querySelectorAll(".section");
    sectiuni.forEach(function(sec) {
        sec.addEventListener("mouseover", function () {
            this.style.boxShadow = "0 0 10px rgba(0,0,0,0.15)";
            this.style.transition = "0.3s";
        });

        sec.addEventListener("mouseout", function () {
            this.style.boxShadow = "none";
        });
    });

});

function proceseaza() {
    let nume = document.getElementById("nume").value;
    let mood = document.getElementById("mood").value;

    let mesaj = "";

    if(nume === "" || mood === "") {
        mesaj = "Completează toate câmpurile!";
        document.getElementById("raspuns").style.color = "red";
    } else {
        if(mood === "Depressed") {
            mesaj = nume + ", îți recomandăm un Manhattan 🍷";
        }
        else if(mood === "Romantic") {
            mesaj = nume + ", încearcă un Strawberry Daiquiri ❤️";
        }
        else if(mood === "Party") {
            mesaj = nume + ", mergi pe Long Island 🔥";
        }
        else if(mood === "Casual") {
            mesaj = nume + ", un Mojito 🌿 este perfect";
        }

        document.getElementById("raspuns").style.color = "green";
    }

    document.getElementById("raspuns").innerHTML = mesaj;
}

function valideazaFormular() {
    let nume = document.getElementById("nume").value.trim();
    let email = document.getElementById("email").value.trim();
    let mood = document.getElementById("mood").value;
    let eroare = document.getElementById("eroare");

    let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nume.length < 3) {
        eroare.innerHTML = "Numele trebuie să aibă minim 3 caractere.";
        return false;
    }

    if (!regexEmail.test(email)) {
        eroare.innerHTML = "Email invalid.";
        return false;
    }

    if (mood == "") {
        eroare.innerHTML = "Selectează un mood.";
        return false;
    }

    eroare.innerHTML = "";
    return true;
}

window.addEventListener("load", function () {

  const buttons = document.querySelectorAll(".ajax-menu button");
  const result = document.getElementById("moodResult");

  buttons.forEach(btn => {
    btn.addEventListener("click", function () {

      const mood = this.dataset.mood;

      result.innerHTML = "Loading...";

      fetch("moods.json")   
        .then(response => response.json())
        .then(data => {

          let drinks = data[mood];

          let html = "<h3>" + mood + "</h3>";

          drinks.forEach(d => {
            html += "<p>" + d + "</p>";
          });

          result.innerHTML = html;

        })
        .catch(err => {
          result.innerHTML = "AJAX error";
          console.log(err);
        });

    });
  });

});