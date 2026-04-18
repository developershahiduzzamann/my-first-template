import './Countries.css'
import React, { use, useState } from 'react';
import Country from '../Country/Country';

const Countries = ({countriesPromise}) => {
    const [visitCountry, setVisitCountry] = useState([])
    const countriesData = use(countriesPromise)
    const  countries = countriesData.countries 
    const handelVisitedCountry =(country)=>{
        console.log("I Love My Country", country)
        const newVisitedCountry = [...visitCountry,country];
        setVisitCountry(newVisitedCountry)
    }
    return (
        <div>
            <h1>I The Countries {countries.length}</h1>
            <h3>Total Country Visited: {visitCountry.length}</h3>
            <ol>
                {visitCountry.map(country=><li>{country.name.common}</li>)}
            </ol>
            <div className='countries'>
                {
                countries.map(country => <Country key = {country.cca3.cca3} country ={country} handelVisitedCountry = {handelVisitedCountry}></Country>)
            }
            </div>
        </div>
    );
};

export default Countries;