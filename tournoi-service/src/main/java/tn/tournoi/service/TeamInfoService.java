package tn.tournoi.service;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Optional;

/** Consomme l'API externe gratuite TheSportsDB (logo, stade, pays d'une equipe). */
@Service
public class TeamInfoService {

    @JsonIgnoreProperties(ignoreUnknown = true)
    public record SportsDbTeam(String strTeam, String strBadge, String strStadium, String strCountry) {}

    @JsonIgnoreProperties(ignoreUnknown = true)
    public record SportsDbResponse(List<SportsDbTeam> teams) {}

    private final RestClient restClient;

    public TeamInfoService(@Value("${sportsdb.api.url}") String apiUrl) {
        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(3000);
        factory.setReadTimeout(3000);
        this.restClient = RestClient.builder().baseUrl(apiUrl).requestFactory(factory).build();
    }

    public Optional<SportsDbTeam> find(String teamName) {
        try {
            SportsDbResponse response = restClient.get()
                    .uri(uriBuilder -> uriBuilder.path("/searchteams.php").queryParam("t", teamName).build())
                    .retrieve()
                    .body(SportsDbResponse.class);
            if (response == null || response.teams() == null || response.teams().isEmpty()) {
                return Optional.empty();
            }
            return Optional.of(response.teams().get(0));
        } catch (Exception e) {
            // l'API externe est indisponible : l'application continue sans logo
            return Optional.empty();
        }
    }
}
