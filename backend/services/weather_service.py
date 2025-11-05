from adapters.base_adapter import WeatherAdapter
from adapters.openweather_adapter import OpenWeatherAdapter
from adapters.weatherapi_adapter import WeatherAPIAdapter
import re

class WeatherService:
    def __init__(self):
        self._adapters = {
            "openweather": OpenWeatherAdapter(),
            "weatherapi": WeatherAPIAdapter()
        }
    
    def _sanitize_city(self, city: str) -> str:
        """Valida y limpia el nombre de la ciudad"""
        # Remover caracteres peligrosos
        city = re.sub(r'[^\w\s,-]', '', city)
        if len(city) < 2 or len(city) > 100:
            raise ValueError("Nombre de ciudad inválido")
        return city.strip()

    def get_weather(self, provider: str, city: str):
        if provider not in self._adapters:
            raise ValueError(f"Proveedor '{provider}' no soportado")
        
        clean_city = self._sanitize_city(city)
        return self._adapters[provider].get_weather(clean_city)