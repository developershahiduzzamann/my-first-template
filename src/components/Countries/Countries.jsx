import './Countries.css'
import React, { use, useState } from 'react';
import Country from '../Country/Country';

const Countries = ({countriesPromise}) => {
    const [visitCountry, setVisitCountry] = useState([])
    const countriesData = use(countriesPromise)
    const  countries = countriesData.countries 
    const handelVisitedCountry =(country)=>{
        console.log("I Love My Country", country)
    }
    return (
        <div>
            <h1>Countries {countries.length}</h1>
            <div className='countries'>
                {
                countries.map(country => <Country key = {country.cca3.cca3} country ={country} handelVisitedCountry = {handelVisitedCountry}></Country>)
            }
            </div>
        </div>
    );
};

export default Countries;