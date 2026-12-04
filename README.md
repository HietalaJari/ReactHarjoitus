# Northwind React

React-käyttöliittymä Northwind-esimerkkitietokannalle. Sovellus hakee ja muokkaa tietoja omasta .NET REST -rajapinnastani ([NorthwindRestApi](https://github.com/HietalaJari/NorthwindRestApi)).

Tein projektin harjoitustyönä tieto- ja viestintätekniikan opinnoissa Careeriassa.

## Mitä sovelluksella voi tehdä

- **Kirjautuminen.** Käyttäjä kirjautuu tunnuksella ja salasanalla, ja rajapinta palauttaa tokenin. Token lähetetään mukana jokaisessa pyynnössä (`Authorization: Bearer ...`).
- **Käyttöoikeustasot.** Käyttäjien hallinta näkyy vain pääkäyttäjälle (access level 1).
- **Asiakkaat, tuotteet ja käyttäjät.** Listaus sekä lisäys, muokkaus ja poisto (CRUD).
- **Ilmoitukset.** Onnistuneet ja epäonnistuneet toiminnot näytetään käyttäjälle viestinä.

## Tekniikat

- React 19 ja Vite
- React Router (sivujen välinen navigointi)
- Axios (HTTP-pyynnöt rajapintaan)
- React Bootstrap (ulkoasu)
- Jest ja React Testing Library (komponenttitestit)
- Cypress (end-to-end-testit sekä käyttöliittymälle että rajapinnalle)

## Rakenne

```
src/
  services/        Rajapintakutsut (Auth, Customer, Products, User)
  Login.jsx        Kirjautuminen
  CustomerList.jsx Asiakkaat (+ CustomerAdd, CustomerEdit)
  Products.jsx     Tuotteet (+ ProductAdd, ProductEdit)
  UserList.jsx     Käyttäjät (+ UserAdd, UserEdit)
  Product.test.jsx Jest-testit
cypress/e2e/       Cypress-testit
```

Rajapintakutsut on erotettu omiin service-tiedostoihinsa, jotta komponentit eivät käsittele HTTP-pyyntöjä suoraan.

## Käynnistys

Sovellus tarvitsee rinnalleen käynnissä olevan [NorthwindRestApi](https://github.com/HietalaJari/NorthwindRestApi)-rajapinnan (oletuksena `https://localhost:7138`).

```
npm install
npm run dev
```

Sovellus aukeaa osoitteeseen `http://localhost:5173`.

## Testit

```
npm test            # Jest-komponenttitestit
npx cypress open    # Cypress-testit (sovelluksen ja rajapinnan pitää olla käynnissä)
```
