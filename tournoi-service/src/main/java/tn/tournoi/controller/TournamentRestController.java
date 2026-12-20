package tn.tournoi.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import tn.tournoi.entities.Tournament;
import tn.tournoi.repository.MatchRepository;
import tn.tournoi.repository.TeamRepository;
import tn.tournoi.repository.TournamentRepository;
import tn.tournoi.service.StandingService;
import tn.tournoi.service.StandingService.StandingRow;

import java.util.List;

@RestController
@RequestMapping("/api/tournaments")
public class TournamentRestController {

    private final TournamentRepository tournamentRepository;
    private final TeamRepository teamRepository;
    private final MatchRepository matchRepository;
    private final StandingService standingService;

    public TournamentRestController(TournamentRepository tournamentRepository, TeamRepository teamRepository,
                                    MatchRepository matchRepository, StandingService standingService) {
        this.tournamentRepository = tournamentRepository;
        this.teamRepository = teamRepository;
        this.matchRepository = matchRepository;
        this.standingService = standingService;
    }

    @GetMapping
    public List<Tournament> getAll() {
        return tournamentRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Tournament> getById(@PathVariable Long id) {
        return tournamentRepository.findById(id).map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Tournament> create(@RequestBody Tournament tournament) {
        tournament.setId(null);
        return ResponseEntity.status(201).body(tournamentRepository.save(tournament));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Tournament> update(@PathVariable Long id, @RequestBody Tournament newTournament) {
        if (!tournamentRepository.existsById(id)) return ResponseEntity.notFound().build();
        newTournament.setId(id);
        return ResponseEntity.ok(tournamentRepository.save(newTournament));
    }

    @DeleteMapping("/{id}")
    @Transactional
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!tournamentRepository.existsById(id)) return ResponseEntity.notFound().build();
        matchRepository.deleteByTournamentId(id);
        teamRepository.deleteAll(teamRepository.findByTournamentId(id));
        tournamentRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // Classement du tournoi
    @GetMapping("/{id}/standings")
    public List<StandingRow> standings(@PathVariable Long id) {
        return standingService.compute(id);
    }
}
