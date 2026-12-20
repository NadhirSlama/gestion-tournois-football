package tn.tournoi.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.tournoi.entities.FootballMatch;

import java.util.List;

public interface MatchRepository extends JpaRepository<FootballMatch, Long> {
    List<FootballMatch> findByTournamentIdOrderByMatchDateAsc(Long tournamentId);
    List<FootballMatch> findByTournamentIdAndPlayedTrue(Long tournamentId);
    void deleteByHomeTeamIdOrAwayTeamId(Long homeId, Long awayId);
    void deleteByTournamentId(Long tournamentId);
}
