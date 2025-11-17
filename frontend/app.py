from flask import Flask, render_template, request, redirect, url_for, flash
import requests
import os

app = Flask(__name__)
app.secret_key = os.environ.get('FLASK_SECRET', 'devsecret')

BACKEND_URL = os.environ.get('BACKEND_URL', 'http://localhost:5000/api')

MOVIES = [
    {"id": "tt0111161", "title": "The Shawshank Redemption"},
    {"id": "tt0068646", "title": "The Godfather"},
    {"id": "tt0468569", "title": "The Dark Knight"},
    {"id": "tt0137523", "title": "Fight Club"}
]

@app.route('/')
def index():
    return render_template('index.html', movies=MOVIES)

@app.route('/movie/<movie_id>', methods=['GET', 'POST'])
def movie_detail(movie_id):
    movie = next((m for m in MOVIES if m['id'] == movie_id), None)
    if not movie:
        flash('Película no encontrada')
        return redirect(url_for('index'))

    if request.method == 'POST':
        username = request.form.get('username')
        text = request.form.get('text')
        rating = request.form.get('rating')
        payload = {
            'movieId': movie['id'],
            'movieTitle': movie['title'],
            'username': username,
            'text': text,
            'rating': float(rating) if rating else 0
        }
        resp = requests.post(f"{BACKEND_URL}/reviews", json=payload)
        if resp.status_code in (200,201):
            flash('Reseña publicada')
        else:
            flash('Error al publicar: ' + resp.text)

    resp = requests.get(f"{BACKEND_URL}/reviews/{movie_id}")
    reviews = resp.json() if resp.ok else []

    return render_template('movie.html', movie=movie, reviews=reviews)

if __name__ == '__main__':
    app.run(debug=True)
