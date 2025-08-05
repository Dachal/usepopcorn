import { useEffect, useRef } from "react";
import { useState } from "react";
import Loading from "./Loading";
import StarRating from "./StarRating";

export default function SelectedMovie({
  selectedId,
  setSelectedId,
  newKey,
  onAddWatched,
  watched,
}) {
  const [selectedMovie, setSelectedMovie] = useState({});
  const [loading, setLoading] = useState(false);
  const [userRating, setUserRating] = useState("");
  const countRate = useRef(0);

  const isWatched = watched.map((movie) => movie.imdbId).includes(selectedId);
  const watchedRating = watched.find(
    (movie) => movie.imdbId === selectedId
  )?.userRating;
  const {
    Title: title,
    Year: year,
    Poster: poster,
    Runtime: runTime,
    imdbRating,
    Plot: plot,
    Released: released,
    Actors: actors,
    Director: director,
    Genre: genre,
  } = selectedMovie;
  useEffect(
    function () {
      if (!title) return;
      document.title = `Movie || ${title}`;
      return function () {
        document.title = "UsePopCorn";
      };
    },
    [title]
  );
  useEffect(
    function () {
      function callBack(e) {
        if (e.code === "Escape") {
          setSelectedId(null);
        }
      }
      document.addEventListener("keydown", callBack);
      return function () {
        document.removeEventListener("keydown", callBack);
      };
    },
    [setSelectedId]
  );
  useEffect(
    function () {
      if (userRating) countRate.current = countRate.current + 1;
    },
    [userRating]
  );
  function handleAdd() {
    const newWatchedMovie = {
      imdbId: selectedId,
      year,
      title,
      imdbRating: Number(imdbRating),
      poster,
      runTime: Number(runTime.split(" ").at(0)),
      userRating,
      countRate: countRate.current,
    };
    console.log(newWatchedMovie);
    onAddWatched(newWatchedMovie);
    setSelectedId();
  }
  useEffect(
    function () {
      async function fetchSelectedMovie() {
        try {
          setLoading(true);
          const res = await fetch(
            `http://www.omdbapi.com/?apikey=${newKey}&i=${selectedId}`
          );
          const data = await res.json();
          setSelectedMovie(data);
        } catch (err) {
        } finally {
          setLoading(false);
        }
      }
      fetchSelectedMovie();
    },
    [selectedId]
  );

  return (
    <>
      {loading && <Loading />}
      {!loading && (
        <div className="details">
          <header>
            <button className="btn-back" onClick={() => setSelectedId(null)}>
              &larr;
            </button>
            <img src={poster} alt={`poster of ${selectedMovie}`} />
            <div className="details-overview">
              <h2>{title}</h2>
              <p>
                {released} &bull; {runTime}
              </p>
              <p>{genre}</p>
              <p>
                <span>⭐</span> IMDB Rating : {imdbRating}
              </p>
            </div>
          </header>
          <section>
            <div className="rating">
              {!isWatched ? (
                <>
                  <StarRating maxRating={10} onSetRating={setUserRating} />
                  {userRating > 0 && (
                    <button className="btn-add" onClick={handleAdd}>
                      + Add to list
                    </button>
                  )}
                </>
              ) : (
                <p>
                  You already rate this Movie <span>⭐</span> {watchedRating}
                  <span>⭐</span>.
                </p>
              )}
            </div>
            <p>
              <em>
                <span>🎬</span> {plot}
              </em>
            </p>
            <p>
              <span>👥</span> Starring : {actors}
            </p>
            <p>
              <span>🎥</span> Directed by {director}
            </p>
          </section>
        </div>
      )}
    </>
  );
}
