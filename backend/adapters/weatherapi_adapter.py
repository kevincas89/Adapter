import httpx
from adapters.base_adapter import WeatherAdapter
from models.weather import WeatherData
import os
from dotenv import load_dotenv

load_dotenv()

class WeatherAPIAdapter(WeatherAdapter):
    def __init__(self):
        self.api_key = os.getenv("WEATHERAPI_API_KEY")
        if not self.api_key:
            raise ValueError("WEATHERAPI_API_KEY no configurada")

    def get_weather(self, city: str) -> WeatherData:
        url = f"http://api.weatherapi.com/v1/current.json"
        params = {
            "key": self.api_key,
            "q": city,
            "aqi": "no"
        }
        response = httpx.get(url, params=params, timeout=10)
        response.raise_for_status()
        data = response.json()
        return WeatherData(
            ciudad=data["location"]["name"],
            temperatura=round(data["current"]["temp_c"]),
            fuente="WeatherAPI.com"
        )