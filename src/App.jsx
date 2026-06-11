import { useState, useEffect } from 'react'
import { data } from 'motion/react-client'
import SearchBar from './components/SearchBar'
import LoadingSpinner from './components/LoadingSpinner'

function App() {
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [currentCity, setCurrentCity] = useState("")

  const handleSearch = async (city) => {  
    setError(null)
    setLoading(true)
    try {
      const respuesta = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=metric&include=alerts%2Cdays%2Chours%2Ccurrent&key=TH8NCBHDS4EFDK4VSVRHY6822&contentType=json`)
      console.log("Llamando a la api")

      if (!respuesta.ok) {
        throw new Error(`Error en la petición: ${respuesta.status}`)
      }

      const datos = await respuesta.json()
      // console.log(datos.days.length)

      localStorage.setItem('guardado', city)

      localStorage.setItem('savedCities', JSON.stringify(datos))
      localStorage.setItem('savedHour', Date.now().toString())

      setWeatherData(datos)
      // console.log(datos)

      setCurrentCity(city)

    } catch (error) {
      setError(`No se pudo obtener los datos de ${city}: ${error.message}`)
      console.error("Hubo  un problema:", error.message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const ls = localStorage.getItem('guardado')
    const sc = localStorage.getItem('savedCities')
    const sh = localStorage.getItem('savedHour')

    // { ls && {
    //   handleSearch(ls)
    //   return
    // }}

    if (ls && sc && sh) {
      const data = JSON.parse(sc)
      const horaGuardada = Number(sh)
      const diferencia = Date.now() - horaGuardada
      if (diferencia < 1800000) {
        setWeatherData(data)
        setCurrentCity(ls)
        return
      }
      handleSearch(ls)
      return
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const latitud = position.coords.latitude
        const longitud = position.coords.longitude
        const coords = `${latitud},${longitud}`
        console.log(coords)
        handleSearch(coords)
      })      
    }
  }, [])

  return (
    <>
    { loading && <LoadingSpinner/> }
    <SearchBar onSearch={handleSearch}/>
    {/* { loading && <div>Cargando...</div> } */}
    {/* { (loading ? <div>Cargando...</div> : null) } */}
    { error && <div className='font-bold text-red-400 text-center pb-5'>Ha habido un error: {error}</div>}
    { weatherData &&
      <div className='flex flex-col justify-center text-center'>
        <h1 className='font-bold text-white text-3xl p-5'>{weatherData.resolvedAddress}</h1>
        <p className='font-bold text-white text-2xl pb-4'>{weatherData.currentConditions.temp} °C</p>
        <p className='font-bold text-white'>Velocidad del viento: {weatherData.currentConditions.windspeed}</p>
        <p className='font-bold text-white'>Probabilidad de lluvia: {weatherData.currentConditions.precipprob}</p>
        <p className='font-bold text-white'>Condiciones: {weatherData.currentConditions.conditions}</p>

        <div className='proximas-24-horas flex flex-row overflow-x-auto gap-5 p-5
            [&::-webkit-scrollbar]:h-2 
            [&::-webkit-scrollbar-track]:bg-white/5 
            [&::-webkit-scrollbar-track]:rounded-full
            [&::-webkit-scrollbar-thumb]:bg-white/20 
            [&::-webkit-scrollbar-thumb]:rounded-full
            hover:[&::-webkit-scrollbar-thumb]:bg-white/40 max-w-1/2 self-center border border-blue-400 rounded-4xl m-10 border-b-0'>

          { weatherData.days[0].hours.map((h) => {
            return (
              <div key={h.datetime} className='hour-card flex flex-col justify-between items-center bg-gradient-to-b from-blue-500/30 to-blue-600/10 backdrop-blur-md shrink-0 w-36 h-48 rounded-2xl p-4 border border-white/10 shadow-lg text-white transition-transform duration-300 hover:scale-105'>
                <span className="text-sm font-medium tracking-wide text-blue-200/90">{h.datetime.substring(0, 5)}</span>
                <p className="text-3xl font-light tracking-tighter">{h.temp}°C</p>
                <div className="flex flex-col items-center gap-0.5 w-full">
                  { (h.precipprob ? 
                    <span className="text-[11px] font-semibold text-cyan-300 bg-cyan-950/40 px-2 py-0.5 rounded-full backdrop-blur-xs">
                      💧 {h.precipprob}%
                    </span> : 
                    <span className="text-[11px] font-semibold text-cyan-300 bg-cyan-950/40 px-2 py-0.5 rounded-full backdrop-blur-xs">
                      💧 0%
                    </span> 
                  )}
                  <span className="text-xs font-medium text-blue-100/70 capitalize truncate max-w-full px-1">
                    {h.conditions}
                  </span>
                </div>
              </div>
            )
          }) }
        </div>
        <button onClick={ (e) => {handleSearch(currentCity)}} className='self-center m-5 p-4 w-40 rounded-2xl font-bold bg-linear-30 from-blue-400 via-blue-300 to-blue-500 transition-transform duration-300 hover:scale-105 hover:shadow-black/60 shadow-lg'>Refrescar Clima</button>
      </div>
    }
    </>
  )
}

export default App
