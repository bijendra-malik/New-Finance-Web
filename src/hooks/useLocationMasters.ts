import { useEffect, useState } from "react";
import { fetchContinents, fetchCountriesByContinent, fetchStatesByCountryId } from "../api/masters";
import type { Continent, Country } from "../api/masters";

export const useLocationMasters = (continent: string, country = "") => {
  const [continents, setContinents] = useState<Continent[]>([]);
  const [continentsLoading, setContinentsLoading] = useState(true);
  const [countriesFor, setCountriesFor] = useState<{ continent: string; list: Country[] }>({
    continent: "",
    list: [],
  });
  const [statesFor, setStatesFor] = useState<{ country: string; list: string[] }>({
    country: "",
    list: [],
  });

  useEffect(() => {
    let cancelled = false;
    fetchContinents()
      .then((list) => {
        if (!cancelled) setContinents(list);
      })
      .catch(() => {
        if (!cancelled) setContinents([]);
      })
      .finally(() => {
        if (!cancelled) setContinentsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!continent) return;
    const picked = continents.find((item) => item.name === continent);
    if (!picked) return;
    let cancelled = false;
    fetchCountriesByContinent(picked._id)
      .then((list) => {
        if (!cancelled) setCountriesFor({ continent, list });
      })
      .catch(() => {
        if (!cancelled) setCountriesFor({ continent, list: [] });
      });
    return () => {
      cancelled = true;
    };
  }, [continents, continent]);

  useEffect(() => {
    if (!continent || !country) return;
    const list = countriesFor.continent === continent ? countriesFor.list : [];
    const picked = list.find((item) => item.name === country);
    if (!picked) return;
    let cancelled = false;
    fetchStatesByCountryId(picked._id)
      .then((list) => {
        if (!cancelled) setStatesFor({ country, list });
      })
      .catch(() => {
        if (!cancelled) setStatesFor({ country, list: [] });
      });
    return () => {
      cancelled = true;
    };
  }, [continent, country, countriesFor]);

  return {
    continents,
    countries: countriesFor.continent === continent ? countriesFor.list : [],
    states: statesFor.country === country ? statesFor.list : [],
    continentsLoading,
    countriesLoading: continent !== "" && countriesFor.continent !== continent,
    statesLoading: country !== "" && statesFor.country !== country,
  };
};
