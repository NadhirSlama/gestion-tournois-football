package tn.tournoi;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import tn.tournoi.entities.*;
import tn.tournoi.repository.*;
import tn.tournoi.service.TeamInfoService;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@SpringBootApplication
public class TournoiServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(TournoiServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner initDatabase(TournamentRepository tournamentRepository,
                                   TeamRepository teamRepository,
                                   MatchRepository matchRepository,
                                   TeamInfoService teamInfoService) {
        return args -> {
            // ne recree les donnees de demo que si la base est vide
            if (tournamentRepository.count() > 0) return;

            Tournament t = new Tournament();
            t.setName("Mini Champions Cup");
            t.setSeason("2026-2027");
            t.setStatus(TournamentStatus.ONGOING);
            tournamentRepository.save(t);

            List<Team> teams = new ArrayList<>();
            String[][] data = {{"Real Madrid", "Madrid"}, {"Barcelona", "Barcelona"},
                    {"Arsenal", "London"}, {"Bayern Munich", "Munich"}};
            for (String[] d : data) {
                Team team = new Team();
                team.setName(d[0]);
                team.setCity(d[1]);
                team.setTournament(t);
                // consommation de l'API externe : logo et stade
                teamInfoService.find(d[0]).ifPresent(info -> {
                    team.setLogoUrl(info.strBadge());
                    team.setStadium(info.strStadium());
                });
                teams.add(teamRepository.save(team));
            }

            int[][] pairs = {{0, 1}, {2, 3}, {0, 2}, {1, 3}, {0, 3}, {1, 2}};
            int[][] scores = {{2, 1}, {1, 1}, {3, 0}};
            for (int i = 0; i < pairs.length; i++) {
                FootballMatch m = new FootballMatch();
                m.setTournament(t);
                m.setHomeTeam(teams.get(pairs[i][0]));
                m.setAwayTeam(teams.get(pairs[i][1]));
                m.setMatchDate(LocalDate.now().plusDays(i - 3));
                if (i < scores.length) {
                    m.setHomeGoals(scores[i][0]);
                    m.setAwayGoals(scores[i][1]);
                    m.setPlayed(true);
                }
                matchRepository.save(m);
            }
        };
    }
}
