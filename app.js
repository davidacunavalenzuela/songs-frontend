const API_URL = 'https://script.google.com/macros/s/AKfycbzlZGoohBOvr7ayX5OrOjEAokjJeQ8lUT946lRM4ZYigR57P3gT8NRGTWgu-07Szf9qJg/exec';

async function loadSongs() {
  try {
    const response = await fetch(`${API_URL}?action=list`);
    const songs = await response.json();

    const songList = document.getElementById('songList');
    songList.innerHTML = '';

    songs.forEach(song => {
      const li = document.createElement('li');
      li.textContent = song.titulo;
      li.addEventListener('click', () => loadSongById(song.id));
      songList.appendChild(li);
    });
  } catch (error) {
    console.error('Error al cargar canciones:', error);
  }
}

async function loadSongById(id) {
  try {
    const response = await fetch(`${API_URL}?action=song&id=${id}`);
    const song = await response.json();

    document.getElementById('songTitle').textContent = song.titulo;
    document.getElementById('songLyrics').textContent = song.letra;
  } catch (error) {
    console.error('Error al cargar la canción:', error);
  }
}

loadSongs();