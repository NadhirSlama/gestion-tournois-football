package tn.tournoi.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.tournoi.entities.Team;

import java.util.List;

public interface TeamRepository extends JpaRepository<Team, Long> {
    List<Team> findByTournamentId(Long tournamentId);
}
