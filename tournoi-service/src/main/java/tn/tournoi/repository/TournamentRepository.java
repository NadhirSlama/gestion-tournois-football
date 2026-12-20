package tn.tournoi.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.tournoi.entities.Tournament;

public interface TournamentRepository extends JpaRepository<Tournament, Long> {
}
