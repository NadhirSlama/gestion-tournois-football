package tn.tournoi.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import tn.tournoi.entities.FootballMatch;
import tn.tournoi.repository.MatchRepository;

import java.util.List;

@RestController
@RequestMapping("/api/matches")
public class    MatchRestController {

    public record ResultRequest(int homeGoals, int awayGoals) {}

    private final MatchRepository matchRepository;

    public MatchRestController(MatchRepository matchRepository) {
        this.matchRepository = matchRepository;
    }

    @GetMapping
    public List<FootballMatch> getByTournament(@RequestParam Long tournamentId) {
        return matchRepository.findByTournamentIdOrderByMatchDateAsc(tournamentId);
    }

    @PostMapping
    public ResponseEntity<FootballMatch> create(@RequestBody FootballMatch match) {
        if (match.getHomeTeam() == null || match.getAwayTeam() == null
                || match.getHomeTeam().getId().equals(match.getAwayTeam().getId())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Deux equipes differentes sont obligatoires");
        }
        match.setId(null);
        match.setPlayed(false);
        match.setHomeGoals(null);
        match.setAwayGoals(null);
        return ResponseEntity.status(201).body(matchRepository.save(match));
    }

    // Enregistrer le resultat d'un match
    @PutMapping("/{id}/result")
    public ResponseEntity<FootballMatch> setResult(@PathVariable Long id, @RequestBody ResultRequest result) {
        if (result.homeGoals() < 0 || result.awayGoals() < 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Le score ne peut pas etre negatif");
        }
        FootballMatch match = matchRepository.findById(id).orElse(null);
        if (match == null) return ResponseEntity.notFound().build();
        match.setHomeGoals(result.homeGoals());
        match.setAwayGoals(result.awayGoals());
        match.setPlayed(true);
        return ResponseEntity.ok(matchRepository.save(match));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!matchRepository.existsById(id)) return ResponseEntity.notFound().build();
        matchRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
