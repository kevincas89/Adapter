# 🌦️ Demo del Patrón Adapter: Integración de APIs de Clima

[![FastAPI](https://img.shields.io/badge/FastAPI-0.110.0-009688.svg?style=flat&logo=FastAPI&logoColor=white)](https://fastapi.tiangolo.com)
[![Python](https://img.shields.io/badge/Python-3.8+-blue.svg?style=flat&logo=python&logoColor=white)](https://www.python.org)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Este proyecto demuestra el uso del **patrón de diseño Adapter** para integrar múltiples APIs externas con interfaces incompatibles, exponiendo una única interfaz coherente tanto al backend como al frontend.

![Demo Screenshot](https://via.placeholder.com/800x400/4361ee/ffffff?text=Clima+con+Patr%C3%B3n+Adapter)

---

## 🎯 Objetivos del Proyecto

- ✅ Aplicar el **patrón Adapter** en un contexto real
- ✅ Seguir los principios **SOLID**:
  - **Single Responsibility**: Cada clase tiene una única responsabilidad
  - **Open/Closed**: Extensible sin modificar código existente
  - **Dependency Inversion**: El servicio depende de abstracciones, no implementaciones concretas
- ✅ Crear una arquitectura **extensible**: añadir nuevas APIs solo requiere un nuevo adaptador
- ✅ Mantener el **frontend desacoplado** del origen de los datos
- ✅ Comparación en tiempo real de múltiples proveedores de clima

---

## 🏗️ Arquitectura

```
┌─────────────────────────────────────────────────────┐
│                    FRONTEND                          │
│              (HTML + CSS + JavaScript)               │
└─────────────────┬───────────────────────────────────┘
                  │ HTTP/JSON
                  ▼
┌─────────────────────────────────────────────────────┐
│                 FastAPI Backend                      │
│  ┌───────────────────────────────────────────────┐  │
│  │          WeatherService                       │  │
│  │      (Interfaz Unificada)                     │  │
│  └───────────────┬───────────────────────────────┘  │
│                  │                                   │
│      ┌───────────┴───────────┐                      │
│      ▼                       ▼                       │
│  ┌─────────────┐      ┌─────────────┐              │
│  │ OpenWeather │      │ WeatherAPI  │              │
│  │  Adapter    │      │   Adapter   │              │
│  └──────┬──────┘      └──────┬──────┘              │
└─────────┼─────────────────────┼─────────────────────┘
          │                     │
          ▼                     ▼
    ┌─────────┐           ┌─────────┐
    │ OpenWea-│           │ Weather │
    │ ther API│           │ API.com │
    └─────────┘           └─────────┘
```

---

## 📂 Estructura del Proyecto

```
clima-adapter-demo/
│
├── backend/
│   ├── main.py                      # Punto de entrada FastAPI
│   ├── .env                         # Variables de entorno (API keys)
│   ├── requirements.txt             # Dependencias Python
│   │
│   ├── adapters/
│   │   ├── __init__.py
│   │   ├── base_adapter.py          # Interfaz abstracta (ABC)
│   │   ├── openweather_adapter.py   # Adaptador OpenWeatherMap
│   │   └── weatherapi_adapter.py    # Adaptador WeatherAPI.com
│   │
│   ├── services/
│   │   ├── __init__.py
│   │   └── weather_service.py       # Servicio que coordina adaptadores
│   │
│   └── models/
│       ├── __init__.py
│       └── weather.py               # Modelo de datos (Pydantic)
│
├── frontend/
│   ├── index.html                   # Interfaz de usuario
│   ├── style.css                    # Estilos
│   └── script.js                    # Lógica del cliente
│
└── README.md                        # Este archivo
```

---

## 🛠️ Tecnologías Utilizadas

### Backend
- **FastAPI** (0.110.0) - Framework web moderno y rápido
- **Uvicorn** (0.27.1) - Servidor ASGI
- **httpx** (0.25.2) - Cliente HTTP asíncrono
- **Pydantic** - Validación de datos
- **python-dotenv** (1.0.1) - Gestión de variables de entorno

### Frontend
- **HTML5** - Estructura
- **CSS3** - Estilos con variables CSS y gradientes
- **Vanilla JavaScript** - Sin frameworks, ES6+

### APIs Externas
- [OpenWeatherMap API](https://openweathermap.org/api) - Proveedor de clima #1
- [WeatherAPI.com](https://www.weatherapi.com/) - Proveedor de clima #2

---

## 🚀 Instalación y Configuración

### Prerrequisitos

- Python 3.8 o superior
- pip (gestor de paquetes de Python)
- Navegador web moderno

### Paso 1: Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/clima-adapter-demo.git
cd clima-adapter-demo
```

### Paso 2: Obtener API Keys

1. **OpenWeatherMap**:
   - Regístrate en [https://openweathermap.org/api](https://openweathermap.org/api)
   - Obtén tu API key gratuita (2000 llamadas/día)

2. **WeatherAPI.com**:
   - Regístrate en [https://www.weatherapi.com/signup.aspx](https://www.weatherapi.com/signup.aspx)
   - Obtén tu API key gratuita (1M llamadas/mes)

### Paso 3: Configurar Variables de Entorno

Crea el archivo `backend/.env`:

```bash
cd backend
touch .env
```

Edita `.env` y añade tus API keys:

```env
OPENWEATHER_API_KEY=tu_clave_aqui
WEATHERAPI_API_KEY=tu_clave_aqui
```

⚠️ **IMPORTANTE**: Nunca subas este archivo a Git. Ya está incluido en `.gitignore`.

### Paso 4: Instalar Dependencias del Backend

```bash
# Desde la carpeta backend/
pip install -r requirements.txt
```

### Paso 5: Iniciar el Backend

```bash
# Desde la carpeta backend/
python -m uvicorn main:app --reload --port 8000
```

Deberías ver:
```
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
✅ Adaptadores inicializados correctamente
```

### Paso 6: Iniciar el Frontend

En otra terminal:

```bash
# Desde la carpeta frontend/
python -m http.server 8080
```

### Paso 7: Acceder a la Aplicación

Abre tu navegador y visita:
```
http://localhost:8080
```

---

## 🎮 Uso

1. **Buscar una ciudad**:
   - Escribe al menos 2 caracteres en el campo de búsqueda
   - Aparecerán sugerencias automáticas
   - Haz clic en una ciudad o presiona Enter

2. **Ver resultados**:
   - La aplicación consulta ambas APIs simultáneamente
   - Los resultados se muestran lado a lado
   - Cada panel indica la fuente de los datos

3. **Comparar temperaturas**:
   - Observa las diferencias entre proveedores
   - Todas las temperaturas se muestran en Celsius

---

## 🧪 Probar la API Directamente

### Endpoint de Bienvenida
```bash
curl http://127.0.0.1:8000/
```

### Consultar OpenWeatherMap
```bash
curl http://127.0.0.1:8000/weather/openweather/Madrid
```

Respuesta esperada:
```json
{
  "ciudad": "Madrid",
  "temperatura": 15,
  "fuente": "OpenWeatherMap"
}
```

### Consultar WeatherAPI.com
```bash
curl http://127.0.0.1:8000/weather/weatherapi/London
```

### Documentación Interactiva

FastAPI genera documentación automática:
- **Swagger UI**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
- **ReDoc**: [http://127.0.0.1:8000/redoc](http://127.0.0.1:8000/redoc)

---

## 🔧 Configuración Avanzada

### Cambiar Puertos

**Backend:**
```bash
uvicorn main:app --reload --port 9000
```

**Frontend:**
```bash
python -m http.server 9090
```

Actualiza las URLs en `frontend/script.js`:
```javascript
const response = await fetch(`http://127.0.0.1:9000/weather/${provider}/${city}`);
```

### CORS para Producción

Edita `backend/main.py`:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://tu-dominio.com"],
    allow_credentials=True,
    allow_methods=["GET"],
    allow_headers=["*"],
)
```

---

## 🧩 Añadir un Nuevo Adaptador

El patrón Adapter hace que agregar nuevos proveedores sea muy simple:

### 1. Crear el Adaptador

```python
# backend/adapters/nuevo_proveedor_adapter.py
import httpx
from adapters.base_adapter import WeatherAdapter
from models.weather import WeatherData
import os

class NuevoProveedorAdapter(WeatherAdapter):
    def __init__(self):
        self.api_key = os.getenv("NUEVO_PROVEEDOR_API_KEY")
        if not self.api_key:
            raise ValueError("NUEVO_PROVEEDOR_API_KEY no configurada")
    
    def get_weather(self, city: str) -> WeatherData:
        url = "https://api.nuevo-proveedor.com/weather"
        params = {"city": city, "key": self.api_key}
        
        response = httpx.get(url, params=params, timeout=10)
        response.raise_for_status()
        data = response.json()
        
        return WeatherData(
            ciudad=data["location"],
            temperatura=round(data["temp"]),
            fuente="Nuevo Proveedor"
        )
```

### 2. Registrar en el Servicio

```python
# backend/services/weather_service.py
from adapters.nuevo_proveedor_adapter import NuevoProveedorAdapter

class WeatherService:
    def __init__(self):
        self._adapters = {
            "openweather": OpenWeatherAdapter(),
            "weatherapi": WeatherAPIAdapter(),
            "nuevoproveedor": NuevoProveedorAdapter()  # ← Agregar aquí
        }
```

### 3. Añadir API Key al .env

```env
NUEVO_PROVEEDOR_API_KEY=tu_nueva_key
```

¡Listo! El nuevo proveedor ya está disponible en:
```
http://127.0.0.1:8000/weather/nuevoproveedor/Madrid
```

---

## 🐛 Solución de Problemas

### El backend no inicia

**Error**: `ValueError: OPENWEATHER_API_KEY no configurada`

**Solución**: Verifica que el archivo `.env` existe en `backend/` y contiene tus API keys.

---

### Error 401 Unauthorized

**Causa**: API key inválida o expirada

**Solución**:
1. Verifica las keys en el dashboard de cada proveedor
2. Regenera las keys si es necesario
3. Actualiza el archivo `.env`

---

### Error de CORS en el navegador

**Error**: `Access to fetch blocked by CORS policy`

**Solución**: Verifica que el backend esté corriendo en el puerto correcto y que las URLs en `main.py` coincidan con el frontend.

---

### Ciudad no encontrada

**Error 404**: `Ciudad 'XYZ' no encontrada`

**Causa**: La ciudad no existe en la API o el nombre está mal escrito

**Solución**: Intenta con nombres en inglés (ej: "Munich" en lugar de "München")

---


## 📊 Limitaciones de las APIs Gratuitas

| Proveedor | Límite Gratuito | Frecuencia |
|-----------|-----------------|------------|
| OpenWeatherMap | 1,000 llamadas/día | 60 llamadas/minuto |
| WeatherAPI.com | 1,000,000 llamadas/mes | Sin límite especificado |

⚠️ **Recomendación**: Implementa caché para reducir llamadas en producción.

---

## 📚 Patrones de Diseño Aplicados

### 1. **Adapter Pattern** 🎯
**Propósito**: Convertir la interfaz de una clase en otra interfaz que los clientes esperan.

**Implementación**:
- `WeatherAdapter` → Interfaz abstracta
- `OpenWeatherAdapter` → Adaptador concreto #1
- `WeatherAPIAdapter` → Adaptador concreto #2

### 2. **Dependency Inversion Principle** (SOLID)
El `WeatherService` depende de la abstracción `WeatherAdapter`, no de implementaciones concretas.

### 3. **Single Responsibility Principle** (SOLID)
Cada clase tiene una responsabilidad única:
- `main.py` → Endpoints HTTP
- `WeatherService` → Coordinación de adaptadores
- `OpenWeatherAdapter` → Comunicación con OpenWeather
- `WeatherAPIAdapter` → Comunicación con WeatherAPI

