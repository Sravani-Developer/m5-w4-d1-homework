import { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import countries from 'i18n-iso-countries';
import enLocale from 'i18n-iso-countries/langs/en.json';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLocationDot,
  faTemperatureHigh,
  faTemperatureLow,
} from '@fortawesome/free-solid-svg-icons';
import './App.css';

countries.registerLocale(enLocale);

function App() {
  const [apiData, setApiData] = useState({});
  const [apiError, setApiError] = useState('');
  const [getState, setGetState] = useState('');
  const [state, setState] = useState('');

  const apiKey = process.env.REACT_APP_API_KEY;
  const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${state}&appid=${apiKey}`;

  useEffect(() => {
    if (!state || !apiKey) {
      return;
    }

    setApiError('');

    fetch(apiURL)
      .then((response) => response.json())
      .then((data) => {
        if (data.cod !== 200) {
          setApiData({});
          setApiError(data.message || 'Unable to load weather data.');
          return;
        }

        setApiData(data);
      })
      .catch(() => {
        setApiData({});
        setApiError('Unable to load weather data.');
      });
  }, [apiURL, apiKey, state]);

  const inputHandler = (event) => {
    setGetState(event.target.value);
  };

  const submitHandler = (event) => {
    event.preventDefault();
    setApiData({});
    setApiError('');
    setState(getState.trim());
  };

  const kelvinToFarenheit = (value) => {
    return (((value - 273.15) * 9) / 5 + 32).toFixed(0);
  };

  const countryName = apiData.sys?.country
    ? countries.getName(apiData.sys.country, 'en') || apiData.sys.country
    : '';

  const emptyMessage = !apiKey
    ? 'Add your OpenWeather API key to the .env file to load weather data.'
    : apiError
      ? apiError
    : state
      ? 'No weather data found for that location.'
      : 'Search for a city to view the current weather.';

  return (
    <div className="app-shell">
      <div className="weather-frame">
        <div className="weather-app">
          <h1 className="title">React Weather App</h1>

          <form className="search-form" onSubmit={submitHandler}>
            <label className="form-label search-label" htmlFor="city-input">
              Enter Location :
            </label>
            <input
              id="city-input"
              type="text"
              className="form-control search-input"
              placeholder="Irvine, USA"
              onChange={inputHandler}
              value={getState}
            />
            <button className="btn btn-primary search-button" type="submit">
              Search
            </button>
          </form>

          <div className="weather-info">
            {apiData.main ? (
              <>
                <img
                  className="weather-icon"
                  src={`https://openweathermap.org/img/wn/${apiData.weather[0].icon}@4x.png`}
                  alt={apiData.weather[0].description}
                />
                <h2 className="temperature">{kelvinToFarenheit(apiData.main.temp)}&deg;F</h2>
                <h3 className="location">
                  <FontAwesomeIcon icon={faLocationDot} /> {apiData.name}
                </h3>

                <div className="detail-row">
                  <div className="detail-column detail-left">
                    <p className="detail-item">
                      <FontAwesomeIcon className="low-icon" icon={faTemperatureLow} />{' '}
                      {kelvinToFarenheit(apiData.main.temp_min)}&deg; F
                    </p>
                    <p className="detail-item">
                      <FontAwesomeIcon className="high-icon" icon={faTemperatureHigh} />{' '}
                      {kelvinToFarenheit(apiData.main.temp_max)}&deg; F
                    </p>
                  </div>

                  <div className="detail-column detail-right">
                    <p className="detail-item status-text">{apiData.weather[0].main}</p>
                    <p className="detail-item">{countryName}</p>
                  </div>
                </div>
              </>
            ) : (
              <p className="empty-state">{emptyMessage}</p>
            )}
          </div>

          <p className="app-footer">&copy; React Weather App</p>
        </div>
      </div>
    </div>
  );
}

export default App;
