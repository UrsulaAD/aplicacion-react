import React, { useState } from 'react'

export const WheaterApp = () => {

    const[ciudad, setCiudad] = useState('')
    const urlBase = 'https://api.openweathermap.org/data/2.5/weather'
    const API_KEY = 'cda0d7213cbb5ed8758b6de726573394'

    const handleCambioCiudad = (e) =>{
        setCiudad(e.target.value);
    }

    const [dataClima, setClima] = useState(null)

    const fetchClima = async () =>{
        try{
            const response = await fetch(`${urlBase}?q=${ciudad}&appid=${API_KEY}`)
            const data = await response.json()
            setClima(data)
        }catch(error){
            console.log('Ocurrio el siguiente problema: ', error)

        }
    }

    const handleSubmit = (e) =>{
        e.preventDefault()
        if(ciudad.length > 0) fetchClima()
    }

  return (
    <>
    <div className='container'>
        <h1>Aplicacion Clima</h1>
        <form onSubmit={handleSubmit}>
            <input type='text'
            value={ciudad}
            onChange={handleCambioCiudad}/>
            <button type='submit'>Consultar</button>
        </form>
        {
            dataClima && (
                <div>
                    <h2>{dataClima.name}</h2>
                    <p>Temperatura: {parseInt(dataClima?.main?.temp - 273.15)}°C</p>
                    <p>Condicion meteorologica: {dataClima.weather[0].description}</p>
                    <img src= {` https://openweathermap.org/img/wn/${dataClima.weather[0].icon}@2x.png`}/>

                </div>
            )
        }
    </div>
    </>
  )
}
