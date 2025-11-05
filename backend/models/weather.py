from pydantic import BaseModel

class WeatherData(BaseModel):
    ciudad: str
    temperatura: int
    fuente: str