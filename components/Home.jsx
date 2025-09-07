import React from 'react'
import '../style.css'
import Header from './Header'
import SearchFilterBar from './SearchFilterBar'
import CountryList from "./CountriesList"
const useState = React.useState

function Home() {
  const [query, setQuery] = useState("");
  const [select, setSelect] = useState("");
  return (
    <>
      <Header />
      <SearchFilterBar setQuery={setQuery} setSelect={setSelect}/>
      <CountryList query={query} select={select}/>
    </>
  )
}
export default Home