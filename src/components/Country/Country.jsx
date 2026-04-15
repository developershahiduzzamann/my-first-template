import './Country.css'
import React, { useState } from 'react';
const Country = ({country, handelVisitedCountry}) => {
    const [visited, setVisited] = useState(false)
    const handelClick=()=>{
        setVisited(visited ? false : true)
        handelVisitedCountry(country)
    }
    return (
        <div className= {`country ${visited && 'country-visited'}`}>
            <img className='img' src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common}</h3>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} {country.area.area >300000 ? "Big Country" : "Small Country"}</p>
            <button className='btn' onClick={handelClick} >{visited ? "Visited" : "Not Visited" } </button>
        </div>
    );
};

export default Country;