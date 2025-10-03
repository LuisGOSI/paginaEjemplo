require("dotenv").config()
const TMDB_API_KEY = process.env.API_KEY
var ruta = require("express").Router()


ruta.get("/", async (req, res) =>{
    try {
        const url = `https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_API_KEY}&language=es-MX`;

        const response = await fetch(url);
        const data = await response.json();

        if (response.ok) {
            res.render('pages/home', { movies: data.results });
        } else {
            console.error('Error al obtener películas:', data.status_message);
            res.render('pages/home', { movies: null, error: data.status_message });
        }

    } catch (error) {
        console.error('Error en la llamada a la API:', error);
        res.render('pages/home', { movies: null, error: 'Hubo un error al cargar las películas.' });
    }
});


ruta.get("/generos", async (req, res) => {
    try {
        const url = `https://api.themoviedb.org/3/genre/movie/list?api_key=${TMDB_API_KEY}&language=es-MX`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (response.ok) {
            res.render('pages/genres', { genres: data.genres });
        } else {
            console.error('Error al obtener géneros:', data.status_message);
            res.render('pages/genres', { genres: null, error: data.status_message });
        }
    } catch (error) {
        console.error('Error en la llamada a la API:', error);
        res.render('pages/genres', { genres: null, error: 'Hubo un error al cargar los géneros.' });
    }
});


module.exports = ruta;
