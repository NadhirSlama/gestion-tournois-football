package tn.tournoi.entities;

import jakarta.persistence.*;
import lombok.*;

@Entity
@AllArgsConstructor @NoArgsConstructor @Getter @Setter
@Table(name = "teams")
public class Team {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String city;
    private String stadium;
    private String logoUrl;
    @ManyToOne
    @JoinColumn(name = "tournament_id")
    private Tournament tournament;
}
