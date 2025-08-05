import { useEffect, useState } from "react";
import { NavBar, Logo, Found } from "./component/NavBar";
import Search from "./component/Search";
import Main from "./component/Main";
import Box from "./component/Box";
import MovieList from "./component/MovieList";
import SummeryWatched from "./component/summeryWatched";
import WatchedList from "./component/WatchedList";
import Loading from "./component/Loading";
import Error from "./component/Error";
import SelectedMovie from "./component/SelectedMovie";

const key = "9efd21fd";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [watched, setWatched] = useState(function () {
    const saveMovie = localStorage.getItem("watched");
    return JSON.parse(saveMovie);
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const handleAddWatched = (newWatchedMovie) => {
    setWatched((watched) => [...watched, newWatchedMovie]);
  };

  useEffect(
    function () {
      const controller = new AbortController();
      async function fetchMovies() {
        try {
          setLoading(true);
          const res = await fetch(
            `http://www.omdbapi.com/?apikey=${key}&s=${query}`,
            { signal: controller.signal }
          );
          if (!res.ok) throw new Error("No Yeet. WE're lost connection");

          const data = await res.json();

          setMovies(data.Search);
        } catch (err) {
          if (err.name !== "AbortError") setError(err.message);
        } finally {
          setLoading(false);
        }
      }

      setSelectedId(null);
      fetchMovies();
      return function () {
        controller.abort();
      };
    },
    [query]
  );
  useEffect(
    function () {
      localStorage.setItem("watched", JSON.stringify(watched));
    },
    [watched]
  );
  return (
    <>
      <NavBar movies={movies}>
        <Logo />
        <Search query={query} setQuery={setQuery} />
        <Found movies={movies} />
      </NavBar>

      <Main>
        <Box>
          {error && <Error message={error} />}
          {loading && <Loading />}
          {!loading && !error && (
            <MovieList
              movies={movies}
              selectedId={selectedId}
              setSelectedId={setSelectedId}
            />
          )}
        </Box>
        <Box>
          {selectedId ? (
            <SelectedMovie
              newKey={key}
              selectedId={selectedId}
              setSelectedId={setSelectedId}
              watched={watched}
              onAddWatched={handleAddWatched}
            />
          ) : (
            <>
              <SummeryWatched watched={watched} />
              <WatchedList
                watched={watched}
                setWatched={setWatched}
                selectedId={selectedId}
                setSelectedId={setSelectedId}
              />
            </>
          )}
        </Box>
      </Main>
    </>
  );
}
