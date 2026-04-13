# Naruto API Demo

## Beskrivelse
Dette prosjektet er en enkel nettside som viser hvordan man kan bruke en API til å hente og vise data i praksis.

Brukeren kan søke etter en karakter fra Naruto-universet og få opp:
- Bilder av karakteren
- Navn
- Fødselsdato
- Unique traits

## Hvordan det fungerer
1. Brukeren skriver inn navnet på en karakter i inputfeltet
2. Trykker på "Søk"-knappen
3. Programmet sender en forespørsel til API-en:
   https://dattebayo-api.onrender.com/characters
4. JavaScript finner en karakter som matcher søket
5. Informasjonen vises på skjermen

Hvis brukeren søker på nytt, blir det gamle resultatet fjernet og erstattet med det nye.

## Teknologi brukt
- HTML (struktur)
- CSS (design)
- JavaScript (logikk og API-kall)

## Funksjonalitet
- Søke etter karakterer
- Vise bilder fra API
- Vise informasjon om karakteren
- Håndtere feil hvis karakter ikke finnes

## Hvordan kjøre prosjektet
1. Last ned eller klon prosjektet fra GitHub
2. Sørg for at alle filene ligger i samme mappe:
   - index.html
   - style.css
   - index.js
   - naruto-banner.jpg
3. Åpne index.html i nettleseren

## Mappestruktur
/prosjekt
index.html
style.css
index.js
naruto.png

## Forbedringer som kan gjøres
- Vise flere karakterer samtidig
- Legge til loading-indikator
- Bedre design og animasjoner
- Søke med Enter-tast
