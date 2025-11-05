document.addEventListener('DOMContentLoaded', () => {
    const citySearch = document.getElementById('citySearch');
    const searchBtn = document.getElementById('searchBtn');
    const citySuggestions = document.getElementById('citySuggestions');

    // Paneles
    const owLoading = document.getElementById('openweatherLoading');
    const waLoading = document.getElementById('weatherapiLoading');
    const owResult = document.getElementById('openweatherResult');
    const waResult = document.getElementById('weatherapiResult');
    const owError = document.getElementById('owError');
    const waError = document.getElementById('waError');

    const owCity = document.getElementById('owCity');
    const owTemp = document.getElementById('owTemp');
    const owSource = document.getElementById('owSource');
    const waCity = document.getElementById('waCity');
    const waTemp = document.getElementById('waTemp');
    const waSource = document.getElementById('waSource');

    // Lista de ciudades
    const cities = [
        "Madrid", "Barcelona", "Valencia", "Sevilla", "Zaragoza", "Málaga", "Murcia",
        "Palma de Mallorca", "Las Palmas de Gran Canaria", "Bilbao", "Alicante", "Córdoba",
        "Valladolid", "Vigo", "Gijón", "L'Hospitalet de Llobregat", "Vitoria-Gasteiz",
        "Granada", "Elche", "Badalona", "Cartagena", "Tarragona", "Almería", "Santa Cruz de Tenerife",
        "Pamplona", "La Coruña", "Oviedo", "Guadalajara", "San Sebastián", "Burgos", "Salamanca",
        "Santander", "Jaén", "Logroño", "Albacete", "Huelva", "León", "Castellón de la Plana",
        "Badajoz", "Leganés", "Alcalá de Henares", "Fuenlabrada", "Terrassa", "Alcorcón",
        "Getafe", "Cádiz", "Béjar", "Cáceres", "Toledo", "Segovia", "Ávila", "Cuenca",
        "Palencia", "Zamora", "Soria", "Ciudad Real", "Huesca", "Lugo", "Ourense", "Pontevedra",
        "Asturias", "Navarra", "La Rioja", "Cantabria", "Galicia", "Andalucía", "Cataluña",
        "Paris", "London", "Berlin", "Rome", "Tokyo", "New York", "Sydney", "Valledupar"
    ];

    // Mostrar sugerencias
    citySearch.addEventListener('input', () => {
        const query = citySearch.value.trim().toLowerCase();
        
        if (query.length < 2) {
            citySuggestions.classList.add('hidden');
            return;
        }

        const filteredCities = cities.filter(city =>
            city.toLowerCase().includes(query)
        );

        if (filteredCities.length === 0) {
            citySuggestions.classList.add('hidden');
            return;
        }

        citySuggestions.innerHTML = '';
        filteredCities.slice(0, 10).forEach(city => {
            const li = document.createElement('li');
            li.textContent = city;
            li.addEventListener('click', () => {
                citySearch.value = city;
                citySuggestions.classList.add('hidden');
                fetchWeather(city);
            });
            citySuggestions.appendChild(li);
        });

        citySuggestions.classList.remove('hidden');
    });

    // Cerrar sugerencias al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-section')) {
            citySuggestions.classList.add('hidden');
        }
    });

    // Buscar al hacer clic
    searchBtn.addEventListener('click', () => {
        const city = citySearch.value.trim();
        if (city) {
            citySuggestions.classList.add('hidden');
            fetchWeather(city);
        }
    });

    // Buscar al presionar Enter
    citySearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const city = citySearch.value.trim();
            if (city) {
                citySuggestions.classList.add('hidden');
                fetchWeather(city);
            }
        }
    });

    async function fetchWeather(city) {
        console.log('🔍 Buscando clima para:', city);
        
        // Resetear estados
        resetPanels();

        // Mostrar loading
        owLoading.style.display = 'block';
        waLoading.style.display = 'block';

        // Hacer ambas peticiones simultáneamente con Promise.allSettled
        const results = await Promise.allSettled([
            fetchWeatherData('openweather', city),
            fetchWeatherData('weatherapi', city)
        ]);

        // Procesar resultado de OpenWeather
        const [openweatherResult, weatherapiResult] = results;
        
        owLoading.style.display = 'none';
        if (openweatherResult.status === 'fulfilled') {
            owResult.style.display = 'block';
            owCity.textContent = openweatherResult.value.ciudad;
            owTemp.textContent = `${openweatherResult.value.temperatura}°C`;
            owSource.textContent = openweatherResult.value.fuente;
            console.log('✅ OpenWeather OK:', openweatherResult.value);
        } else {
            owError.textContent = `⚠️ ${openweatherResult.reason.message}`;
            owError.style.display = 'block';
            console.error('❌ OpenWeather falló:', openweatherResult.reason);
        }

        // Procesar resultado de WeatherAPI
        waLoading.style.display = 'none';
        if (weatherapiResult.status === 'fulfilled') {
            waResult.style.display = 'block';
            waCity.textContent = weatherapiResult.value.ciudad;
            waTemp.textContent = `${weatherapiResult.value.temperatura}°C`;
            waSource.textContent = weatherapiResult.value.fuente;
            console.log('✅ WeatherAPI OK:', weatherapiResult.value);
        } else {
            waError.textContent = `⚠️ ${weatherapiResult.reason.message}`;
            waError.style.display = 'block';
            console.error('❌ WeatherAPI falló:', weatherapiResult.reason);
        }
    }

    async function fetchWeatherData(provider, city) {
        const url = `http://127.0.0.1:8000/weather/${provider}/${encodeURIComponent(city)}`;
        console.log(`📡 Fetching ${provider}:`, url);
        
        try {
            const response = await fetch(url);
            console.log(`📥 Response ${provider}:`, response.status, response.statusText);
            
            if (!response.ok) {
                let errorMsg = 'Error desconocido';
                try {
                    const err = await response.json();
                    errorMsg = err.detail || errorMsg;
                } catch {
                    errorMsg = `HTTP ${response.status}: ${response.statusText}`;
                }
                throw new Error(errorMsg);
            }
            
            const data = await response.json();
            return data;
        } catch (error) {
            console.error(`❌ Error en ${provider}:`, error);
            throw new Error(`Error con ${provider}: ${error.message}`);
        }
    }

    function resetPanels() {
        owLoading.style.display = 'none';
        waLoading.style.display = 'none';
        owResult.style.display = 'none';
        waResult.style.display = 'none';
        owError.style.display = 'none';
        waError.style.display = 'none';
    }
});