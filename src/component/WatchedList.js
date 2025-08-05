export default function WatchedList({
  watched,
  setWatched,
  selectedId,
  setSelectedId,
}) {
  return (
    <ul className="list">
      {watched?.map((movie) => (
        <li key={movie.imdbId}>
          <img
            src={movie.poster}
            alt={`${movie.title} poster`}
            onClick={() => {
              setSelectedId((selectedId) =>
                movie.imdbId === selectedId ? null : movie.imdbId
              );
            }}
          />
          <h3>{movie.title}</h3>
          <div>
            <p>
              <span>⭐️</span>
              <span>{movie.imdbRating}</span>
            </p>
            <p>
              <span>🌟</span>
              <span>{movie.userRating}</span>
            </p>
            <p>
              <span>⏳</span>
              <span>{movie.runTime} min</span>
            </p>
            <button
              className="btn-delete"
              onClick={() => {
                const filteredData = watched?.filter(
                  (m) => m.imdbId != movie.imdbId
                );

                setWatched(filteredData);
              }}
            >
              X
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
