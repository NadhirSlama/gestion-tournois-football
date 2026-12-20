# Gestion de Tournois de Football

Application web full-stack pour gérer des tournois, des équipes et des matchs, avec calcul automatique du classement.

## Technologies
- **Backend** : Spring Boot, Spring Data JPA, H2, API REST
- **Frontend** : Angular
- **API externe** : TheSportsDB (logos et stades des équipes), consommée avec RestClient

## Lancer le projet
Backend (port 8080) :

    cd tournoi-service
    mvn spring-boot:run

Frontend (port 4200) :

    cd tournoi-front-new
    npm install
    ng serve
