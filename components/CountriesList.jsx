import React from "react";
import CountryCard from "./countryCard";
import "../style.css";
import { useState, useEffect } from "react";

export default function countriesList({ query , select }) {
  const [countryData, setCountryData] = useState([]);

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,capital,currencies,flags,languages,region,subregion,population,area,borders"
    )
      .then((res) => res.json())
      .then((data) => {
        setCountryData(data);
      })
      .catch((err) => console.log(err));
  }, []);

  if(select && select.length > 0 && select !== "all"){
    return (
      <>
      <div className="countriesContainer">
        {countryData
          .filter((country) =>
            country?.region.toLowerCase().includes(select)
          )
          .map((country, index) => (
            <CountryCard key={index} countryData={country} />
          ))}
      </div>
    </>
    )
  }

  return (
    <>
      <div className="countriesContainer">
        {countryData
          .filter((country) =>
            country?.name?.common.toLowerCase().includes(query)
          )
          .map((country, index) => (
            <CountryCard key={index} countryData={country} />
          ))}
      </div>
    </>
  );
}
