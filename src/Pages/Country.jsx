import React, { useEffect, useState, useTransition } from 'react';
import { getCountryData } from '../api/postApi';
import CountryCard from '../Components/Layout/CountryCard';
import Loader from '../Components/UI/Loader';
import SearchFilter from '../Components/UI/SearchFilter';

function Country() {
  const [isPending, startTransition] = useTransition();
  const [countries, setCountries] = useState([]);

  const [search, setSearch] = useState();
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    startTransition(async () => {
      const res = await getCountryData();
      setCountries(res.data);
    });
  }, []);
  if (isPending) return <Loader />

  const searchCountry = (country) => {
    if (!search || search.trim() === "") return true;

    return country.name.common.toLowerCase().includes(search.toLowerCase());
  };

  const filterRegion = (country) => {
    if (filter === "all") return country;
    return country.region === filter;
  };


  const filterCountries = countries.filter(
    (country) => searchCountry(country) && filterRegion(country));
  return (
    <section className='country-section'>
      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        countries={countries}
        setCountries={setCountries}
      />

      <ul className='grid grid-four-cols'>
        {
          filterCountries.map((curCountery, index) => {
            return <CountryCard country={curCountery} key={index} />
          })
        }
      </ul>
    </section>
  )
}

export default Country;