#!/usr/bin/env python3

import cgi
import cgitb
import csv
from datetime import datetime

cgitb.enable()

form = cgi.FieldStorage()

nume = form.getvalue("nume")
email = form.getvalue("email")
mood = form.getvalue("mood")

data = datetime.now().strftime("%d-%m-%Y %H:%M:%S")

# Recomandare după mood
drink = ""

if mood == "Depressed":
    drink = "Whiskey Sour"
elif mood == "Romantic":
    drink = "Mojito"
elif mood == "Party":
    drink = "Long Island"
elif mood == "Casual":
    drink = "Beer"
else:
    drink = "Water"

# Salvare CSV
with open("date.csv", "a", newline="") as f:
    writer = csv.writer(f)
    writer.writerow([nume, email, mood, drink, data])

print("Content-type:text/html\n")

print(f"""
<html>
<head>
<title>Result</title>

<style>
body {{
    font-family: Arial;
    background:#111;
    color:white;
    text-align:center;
    padding-top:80px;
}}

.card {{
    width:500px;
    margin:auto;
    background:#222;
    padding:30px;
    border-radius:15px;
    box-shadow:0 0 20px rgba(255,255,255,0.1);
}}

a {{
    color:#00ccff;
    text-decoration:none;
}}
</style>

</head>

<body>

<div class="card">
<h1>Hello, {nume}</h1>

<p>Your mood: <b>{mood}</b></p>

<p>Recommended drink:</p>

<h2>{drink}</h2>

<p>Saved on {data}</p>

<br>
<a href="/index.html">Back</a>

</div>

</body>
</html>
""")