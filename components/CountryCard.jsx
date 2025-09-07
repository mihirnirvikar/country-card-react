import React from "react";
import "../style.css";
import { Link } from "react-router-dom";

function CountryCard({ countryData }) {
  
  return (
    <>
      <div className="country-card">
        <a href="country.html" className="country-card">
          <div>
            <img src={countryData?.flags?.svg} alt={countryData?.flags?.alt} />
            <div className="card-text">
              <h3 class="country-name">Country: {countryData.name.common}</h3>

              <p>
                <b>Region: </b>
                {countryData.region}
              </p>
              <p>
                <b>Capital: </b>
                {countryData.capital}
              </p>
              
            </div>
          </div>
        </a>
      </div>
    </>
  );
}

export default CountryCard;
