import React from 'react'
import counteyFacts from '../api/countryData.json'
function About() {
  return (
    <section className='section-about container'>
      <h2 className='container-title'>
        Here are Interesting Facts
        <br />
        we're proud of
      </h2>
      <div className='gradient-cards'>
        {
          counteyFacts.map((country) => {
            const { id, countryName, capital, population, interestingFact } = country;
            return (
              <div className='card' key={id}>
                <div className='container-card bg-yellow-box'>
                  <p className='card-tittle'>
                   {id}
                  </p>
                  <p>
                    <span className='card-description'>CountryName:</span>
                   {countryName}
                  </p>
                   <p>
                    <span className='card-description'>Capital:</span>
                   {capital}
                  </p>
                  <p>
                    <span className='card-description'>population:</span>
                    {population}
                  </p>
                  <p>
                    <span className='card-description'> interestingFact:</span>
                   {interestingFact}
                  </p>
                </div>
              </div>
            )
          })
        }
      </div>
    </section>
  )
}

export default About