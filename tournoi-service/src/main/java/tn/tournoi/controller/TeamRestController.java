package tn.tournoi.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import tn.tournoi.entities.Team;
import tn.tournoi.repository.MatchRepository;
import tn.tournoi.repository.TeamRepository;
import tn.tournoi.service.TeamInfoService;

import java.util.List;

@RestController
@RequestMapping("/api/teams")
public class TeamRestController {

    private final TeamRepository teamRepository;
    private final MatchRepository matchRepository;
    private final TeamInfoService teamInfoService;

    public TeamRestController(TeamRepository teamRepository, MatchRepository matchRepository,
                              TeamInfoService teamInfoService) {
        this.teamRepository = teamRepository;
        this.matchRepository = matchRepository;
        this.teamInfoService = teamInfoService;
    }

    @GetMapping
    public List<Team> getByTournament(@RequestParam Long tournamentId) {
        return teamRepository.findByTournamentId(tournamentId);
    }

    // Ajout d'une equipe : le logo et le stade sont recuperes via l'API externe TheSportsDB
    @PostMapping
    public ResponseEntity<Team> create(@RequestBody Team team) {
        team.setId(null);
        teamInfoService.find(team.getName()).ifPresent(info -> {
            if (team.getLogoUrl() == null) team.setLogoUrl(info.strBadge());
            if (team.getStadium() == null) team.setStadium(info.strStadium());
        });
        return ResponseEntity.status(201).body(teamRepository.save(team));
    }

    @DeleteMapping("/{id}")
    @Transactional
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!teamRepository.existsById(id)) return ResponseEntity.notFound().build();
        matchRepository.deleteByHomeTeamIdOrAwayTeamId(id, id);
        teamRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
