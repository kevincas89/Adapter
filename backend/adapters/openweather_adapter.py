import httpx
from adapters.base_adapter import WeatherAdapter
from models.weather import WeatherData
import os
from dotenv import load_dotenv

load_dotenv()

class OpenWeatherAdapter(WeatherAdapter):
    def __init__(self):
        self.api_key = os.getenv("OPENWEATHER_API_KEY")
        if not self.api_key:
            raise ValueError("OPENWEATHER_API_KEY no configurada")

    def get_weather(self, city: str) -> WeatherData:
        url = f"http://api.openweathermap.org/data/2.5/weather"
        params = {
            "q": city,
            "appid": self.api_key,
            "units": "metric"
        }
        response = httpx.get(url, params=params, timeout=10)
        response.raise_for_status()
        data = response.json()
        return WeatherData(
            ciudad=data["name"],
            temperatura=round(data["main"]["temp"]),
            fuente="OpenWeatherMap"
        )