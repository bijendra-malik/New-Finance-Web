import { useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { useLocationMasters } from "../../hooks/useLocationMasters";

/** Continent, country and state selection for the application modal's details step. */
export const useLocationSelection = (
  setFieldErrors: Dispatch<SetStateAction<Record<string, string>>>,
) => {
  const [continent, setContinent] = useState("");
  const [country, setCountry] = useState("");
  const [stateName, setStateName] = useState("");
  const {
    continents: continentOptions,
    countries: countryOptions,
    states: stateOptions,
    continentsLoading,
    countriesLoading,
    statesLoading,
  } = useLocationMasters(continent, country);

  const selectContinent = (name: string) => {
    setContinent(name);
    setCountry("");
    setStateName("");
    setFieldErrors((p) => ({ ...p, continent: "", country: "", state: "" }));
  };

  const selectCountry = (name: string) => {
    setCountry(name);
    setStateName("");
    setFieldErrors((p) => ({ ...p, country: "", state: "" }));
  };

  const selectState = (name: string) => {
    setStateName(name);
    setFieldErrors((p) => ({ ...p, state: "" }));
  };

  const resetLocation = () => {
    setContinent("");
    setCountry("");
    setStateName("");
  };

  return {
    continent,
    country,
    stateName,
    selectContinent,
    selectCountry,
    selectState,
    continentOptions,
    countryOptions,
    stateOptions,
    continentsLoading,
    countriesLoading,
    statesLoading,
    resetLocation,
  };
};
