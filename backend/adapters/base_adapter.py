from abc import ABC, abstractmethod
from models.weather import WeatherData

class WeatherAdapter(ABC):
    @abstractmethod
    def get_weather(self, city: str) -> WeatherData:
        pass