package com.weathernerd.weather.domain;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.List;
import org.junit.jupiter.api.Test;

class CityIdMatcherTest {
    private static final City BERLIN = city("berlin");

    @Test
    void matchesCaseInsensitiveExactIdsBeforeTryingTypoCorrections() {
        assertThat(CityIdMatcher.findUniqueMatch("BERLIN", List.of(BERLIN)))
                .contains(BERLIN);
    }

    @Test
    void matchesSingleInsertionsDeletionsAndSubstitutions() {
        assertThat(CityIdMatcher.findUniqueMatch("berrlin", List.of(BERLIN)))
                .contains(BERLIN);
        assertThat(CityIdMatcher.findUniqueMatch("berln", List.of(BERLIN)))
                .contains(BERLIN);
        assertThat(CityIdMatcher.findUniqueMatch("berlon", List.of(BERLIN)))
                .contains(BERLIN);
    }

    @Test
    void doesNotMatchAnAdjacentCharacterTransposition() {
        assertThat(CityIdMatcher.findUniqueMatch("belrin", List.of(BERLIN)))
                .isEmpty();
    }

    @Test
    void returnsEmptyWhenThereIsNoMatchOrMoreThanOneCandidate() {
        assertThat(CityIdMatcher.findUniqueMatch("london", List.of(BERLIN)))
                .isEmpty();
        assertThat(CityIdMatcher.findUniqueMatch("cat", List.of(city("bat"), city("car"))))
                .isEmpty();
    }

    private static City city(String cityId) {
        return new City(cityId, cityId, "Test country", 0.0, 0.0, "UTC", 1, 1_000, 2025);
    }
}
