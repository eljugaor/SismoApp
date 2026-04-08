# Sismos App

Una aplicación Ionic Angular para visualizar información de sismos utilizando la API de USGS (United States Geological Survey).

## Funcionalidades

- **Últimos 5 sismos**: Muestra los sismos más recientes.
- **Buscar por fechas**: Permite consultar sismos en un rango de fechas.
- **Buscar por magnitud**: Filtra sismos por magnitud mínima y máxima.
- **Buscar por ciudad**: Busca sismos en lugares que contengan el nombre de la ciudad.

## Instalación

1. Clona el repositorio.
2. Instala las dependencias: `npm install`
3. Ejecuta la aplicación: `npm start`
3.1 Ejecuta la aplicación: `ionic serve`

La aplicación se ejecutará en `http://localhost:4200`.

## API Utilizada

- [USGS Earthquake API](https://earthquake.usgs.gov/fdsnws/event/1/)

## Tecnologías

- Ionic Framework
- Angular
- TypeScript

## Notas

- La búsqueda por ciudad es aproximada, basada en el campo 'place' de la API.
- Asegúrate de tener conexión a internet para cargar los datos.