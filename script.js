const API_KEY = 'f4f8d4341b8a06fbc09e7d8c220359ac';
const API_URL = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=ko-KR&page=1`;
const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
const movieGrid = document.getElementById('movieGrid');

async function fetchNowPlaying() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`API 요청 실패: ${response.status}`);
    }
    const data = await response.json();
    renderMovies(data.results || []);
  } catch (error) {
    console.error(error);
    movieGrid.innerHTML = `<div class="error-message">영화 정보를 가져오는 중 오류가 발생했습니다. 다시 시도해주세요.</div>`;
  }
}

function renderMovies(movies) {
  if (!movies.length) {
    movieGrid.innerHTML = `<div class="error-message">현재 상영 중인 영화를 찾을 수 없습니다.</div>`;
    return;
  }

  movieGrid.innerHTML = movies
    .map((movie) => {
      const poster = movie.poster_path
        ? `${IMAGE_BASE}${movie.poster_path}`
        : 'https://via.placeholder.com/500x750?text=No+Image';

      const releaseDate = movie.release_date ? formatDate(movie.release_date) : '개봉일 없음';

      return `
        <article class="movie-card">
          <img class="movie-poster" src="${poster}" alt="${escapeHtml(movie.title)} 포스터" />
          <div class="movie-info">
            <h2 class="movie-title">${escapeHtml(movie.title)}</h2>
            <p class="movie-subtitle">평점 ${movie.vote_average.toFixed(1)} · ${releaseDate}</p>
          </div>
        </article>
      `;
    })
    .join('');
}

function formatDate(dateString) {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${year}년 ${month}월 ${day}일`;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

fetchNowPlaying();
