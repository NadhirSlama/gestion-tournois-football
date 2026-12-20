package tn.tournoi.service;

import org.springframework.stereotype.Service;
import tn.tournoi.entities.FootballMatch;
import tn.tournoi.entities.Team;
import tn.tournoi.repository.MatchRepository;
import tn.tournoi.repository.TeamRepository;

import java.util.*;

/** Calcule le classement : victoire = 3 pts, nul = 1 pt, defaite = 0. */
@Service
public class StandingService {

    public record StandingRow(Long teamId, String team, String logoUrl, int played, int won, int drawn,
                              int lost, int goalsFor, int goalsAgainst, int goalDifference, int points) {}

    private static class Stats {
        int played, won, drawn, lost, gf, ga;
        int points() { return won * 3 + drawn; }
    }

    private final TeamRepository teamRepository;
    private final MatchRepository matchRepository;

    public StandingService(TeamRepository teamRepository, MatchRepository matchRepository) {
        this.teamRepository = teamRepository;
        this.matchRepository = matchRepository;
    }

    public List<StandingRow> compute(Long tournamentId) {
        List<Team> teams = teamRepository.findByTournamentId(tournamentId);
        Map<Long, Stats> stats = new HashMap<>();
        teams.forEach(t -> stats.put(t.getId(), new Stats()));

        for (FootballMatch m : matchRepository.findByTournamentIdAndPlayedTrue(tournamentId)) {
            Stats home = stats.get(m.getHomeTeam().getId());
            Stats away = stats.get(m.getAwayTeam().getId());
            if (home == null || away == null || m.getHomeGoals() == null || m.getAwayGoals() == null) continue;
            int hg = m.getHomeGoals(), ag = m.getAwayGoals();
            home.played++; away.played++;
            home.gf += hg; home.ga += ag;
            away.gf += ag; away.ga += hg;
            if (hg > ag) { home.won++; away.lost++; }
            else if (hg < ag) { away.won++; home.lost++; }
            else { home.drawn++; away.drawn++; }
        }

        List<StandingRow> rows = new ArrayList<>();
        for (Team t : teams) {
            Stats s = stats.get(t.getId());
            rows.add(new StandingRow(t.getId(), t.getName(), t.getLogoUrl(), s.played, s.won, s.drawn,
                    s.lost, s.gf, s.ga, s.gf - s.ga, s.points()));
        }
        rows.sort(Comparator.comparingInt(StandingRow::points).reversed()
                .thenComparing(Comparator.comparingInt(StandingRow::goalDifference).reversed())
                .thenComparing(Comparator.comparingInt(StandingRow::goalsFor).reversed()));
        return rows;
    }
}
