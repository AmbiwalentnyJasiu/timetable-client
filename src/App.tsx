import { useState, useEffect } from "react";
import "./App.css";
import type { TimetableEntry } from "./types/timetable";
import { timetableService } from "./services/timetableService";
import TimetableCards from "./components/TimetableCards";

function App() {
  const [entries, setEntries] = useState<TimetableEntry[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [groupFilter, setGroupFilter] = useState<string>("");

  const fetchTimetable = async (group?: string) => {
    setLoading(true);
    setError(null);
    try {
      let data: TimetableEntry[];
      if (group) {
        data = await timetableService.getGroupTimetable(group);
      } else {
        data = await timetableService.getTimetable();
      }
      setEntries(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Wystąpił błąd");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTimetable();
  }, []);

  const handleFilterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchTimetable(groupFilter);
  };

  const handleReset = () => {
    setGroupFilter("");
    fetchTimetable();
  };

  return (
    <div className="app-container">
      <header>
        <h1>Plan Zajęć</h1>
      </header>

      <main>
        <section className="controls">
          <form onSubmit={handleFilterSubmit}>
            <select
              value={groupFilter}
              onChange={(e) => {
                setGroupFilter(e.target.value);
                if (e.target.value === "") {
                  fetchTimetable();
                } else {
                  fetchTimetable(e.target.value);
                }
              }}
            >
              <option value="">Wybierz grupę...</option>
              <option value="CY1">CY1</option>
              <option value="CY2">CY2</option>
              <option value="CY3">CY3</option>
              <option value="CY4">CY4</option>
              <option value="DS1">DS1</option>
              <option value="DS2">DS2</option>
            </select>
            <button type="submit">Filtruj po grupie</button>
            <button type="button" onClick={handleReset}>
              Pokaż wszystko
            </button>
          </form>
        </section>

        {loading && <p className="no-entries">Ładowanie planu...</p>}
        {error && <p className="error">Błąd: {error}</p>}
        {!loading && !error && <TimetableCards entries={entries} />}
      </main>
    </div>
  );
}

export default App;
