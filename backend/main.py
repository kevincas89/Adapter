from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from services.weather_service import WeatherService
import httpx

app = FastAPI(
    title="Clima Adapter API",
    description="Demo del patrón Adapter con APIs reales",
    version="1.0.0"
)

# CORS configurado para desarrollo local
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:8080",
        "http://127.0.0.1:8080",
        "http://localhost:8000",
        "http://127.0.0.1:8000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

weather_service = WeatherService()

@app.get("/")
async def root():
    """Endpoint de bienvenida"""
    return {
        "message": "Clima Adapter API",
        "version": "1.0.0",
        "endpoints": {
            "weather": "/weather/{provider}/{city}",
            "providers": ["openweather", "weatherapi"]
        }
    }

@app.get("/weather/{provider}/{city}")
async def get_weather(provider: str, city: str):
    """
    Obtiene el clima de una ciudad usando el proveedor especificado
    
    Args:
        provider: 'openweather' o 'weatherapi'
        city: Nombre de la ciudad
    
    Returns:
        WeatherData con ciudad, temperatura y fuente
    """
    print(f"📡 Petición recibida: provider={provider}, city={city}")
    
    try:
        data = weather_service.get_weather(provider.lower(), city)
        print(f"✅ Respuesta exitosa: {data}")
        return data
    
    except ValueError as e:
        print(f"❌ Error de validación: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))
    
    except httpx.HTTPStatusError as e:
        print(f"❌ Error HTTP de API externa: {e.response.status_code}")
        if e.response.status_code == 404:
            raise HTTPException(
                status_code=404,
                detail=f"Ciudad '{city}' no encontrada"
            )
        elif e.response.status_code == 401:
            raise HTTPException(
                status_code=500,
                detail="Error de autenticación con la API (verifica tu API key)"
            )
        else:
            raise HTTPException(
                status_code=502,
                detail=f"Error en la API externa: {e.response.status_code}"
            )
    
    except httpx.TimeoutException:
        print(f"❌ Timeout al consultar la API")
        raise HTTPException(
            status_code=504,
            detail="Timeout al consultar la API del clima"
        )
    
    except Exception as e:
        print(f"❌ Error inesperado: {type(e).__name__}: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Error inesperado: {str(e)}"
        )

if __name__ == "__main__":
    import uvicorn
    print("🚀 Iniciando servidor en http://127.0.0.1:8000")
    uvicorn.run(app, host="127.0.0.1", port=8000)