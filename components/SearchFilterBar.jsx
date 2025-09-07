import React from 'react'
import searchImage from '../src/assets/searchIcon.svg'
import '../style.css'


export default function SearchBar({ setQuery, setSelect }) {
    const onChangeHandle = (e) => {
        setQuery(e.target.value)
    }

    const onSelectHandle = (e) => {
        setSelect(e.target.value)
    }
    return (
        <div class="searchFilter">

            <div class="search">
                <img class="searchIcon" src={searchImage} alt="Search Icon"></img>
                <input type="text" placeholder="Search for a country..." id="searchInput" onChange={onChangeHandle}></input>
            </div>

            <div class="filterContinents">
                <select name="filter" id="filter" onChange={onSelectHandle}>
                    <option value="all" hidden>Filter by Region</option>
                    <option value="all">All Continents</option>
                    <option value="asia">Asia</option>
                    <option value="africa">Africa</option>
                    <option value="america">Americas</option>
                    <option value="europe">Europe</option>
                    <option value="oceania">Oceania</option>
                </select>
            </div>
        </div>
  )
}

