package com.weathernerd.weather.domain;

import java.util.List;
import java.util.Locale;
import java.util.Optional;
import org.apache.commons.text.similarity.LevenshteinDistance;

public final class CityIdMatcher {
    private static final LevenshteinDistance LEVENSHTEIN_DISTANCE =
            LevenshteinDistance.getDefaultInstance();

    private CityIdMatcher() {}

    public static Optional<City> findUniqueMatch(String requestedId, List<City> cities) {
        if (requestedId == null) {
            return Optional.empty();
        }

        Optional<City> caseInsensitiveExact = cities.stream()
                .filter(city -> city.cityId().equalsIgnoreCase(requestedId))
                .findFirst();
        if (caseInsensitiveExact.isPresent()) {
            return caseInsensitiveExact;
        }

        String normalizedRequest = requestedId.toLowerCase(Locale.ROOT);
        City match = null;
        for (City city : cities) {
            if (LEVENSHTEIN_DISTANCE.apply(normalizedRequest, city.cityId()) != 1) {
                continue;
            }
            if (match != null) {
                return Optional.empty();
            }
            match = city;
        }
        return Optional.ofNullable(match);
    }
}
