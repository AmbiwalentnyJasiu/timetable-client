import React from "react";
import type { TimetableEntry } from "../types/timetable";

interface TimetableCardsProps {
  entries: TimetableEntry[];
}

const TimetableCards: React.FC<TimetableCardsProps> = ({ entries }) => {
  if (entries.length === 0) {
    return (
      <p className="no-entries">Nie znaleziono żadnych wpisów w planie.</p>
    );
  }

  // Group entries by date
  const groupedByDate: Record<string, TimetableEntry[]> = {};
  entries.forEach((entry) => {
    if (!groupedByDate[entry.date]) {
      groupedByDate[entry.date] = [];
    }
    groupedByDate[entry.date].push(entry);
  });

  // Helper to parse dd.MM.yyyy format into a Date object
  const parseDate = (dateStr: string): Date => {
    const [day, month, year] = dateStr.split(".").map(Number);
    // Month is 0-indexed in JS Date
    return new Date(year, month - 1, day);
  };

  // Helper to format Date object into dd.MM.yyyy string
  const formatDate = (date: Date): string => {
    const d = date.getDate().toString().padStart(2, "0");
    const m = (date.getMonth() + 1).toString().padStart(2, "0");
    const y = date.getFullYear();
    return `${d}.${m}.${y}`;
  };

  // Find the date range and include missing Saturdays and Sundays
  const processedDatesSet = new Set(Object.keys(groupedByDate));

  if (entries.length > 0) {
    const sortedDates = Object.keys(groupedByDate).sort((a, b) => {
      return parseDate(a).getTime() - parseDate(b).getTime();
    });

    const minDate = parseDate(sortedDates[0]);
    const maxDate = parseDate(sortedDates[sortedDates.length - 1]);

    const tempDate = new Date(minDate);
    // Go through each day in the range and add weekends if missing
    while (tempDate <= maxDate) {
      const dayOfWeek = tempDate.getDay(); // 0 is Sunday, 6 is Saturday
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        const dateStr = formatDate(tempDate);
        if (!groupedByDate[dateStr]) {
          groupedByDate[dateStr] = [];
        }
        processedDatesSet.add(dateStr);
      }
      tempDate.setDate(tempDate.getDate() + 1);
    }
  }

  // Get unique dates and sort them chronologically
  const dates = Array.from(processedDatesSet).sort((a, b) => {
    return parseDate(a).getTime() - parseDate(b).getTime();
  });

  // Helper to get day name
  const getDayName = (dateStr: string) => {
    const date = parseDate(dateStr);
    return date.toLocaleDateString("pl-PL", { weekday: "long" });
  };

  // Helper to get background color class based on type
  const getTypeClass = (type: string) => {
    const normalizedType = type.toLowerCase();
    if (
      normalizedType.includes("lecture") ||
      normalizedType.includes("wykład") ||
      normalizedType === "w"
    )
      return "type-lecture";
    if (
      normalizedType.includes("lab") ||
      normalizedType.includes("laboratorium") ||
      normalizedType === "l"
    )
      return "type-lab";
    if (
      normalizedType.includes("project") ||
      normalizedType.includes("projekt") ||
      normalizedType === "p"
    )
      return "type-project";
    if (
      normalizedType.includes("exercise") ||
      normalizedType.includes("ćwiczenia") ||
      normalizedType === "c"
    )
      return "type-exercise";
    if (
      normalizedType.includes("seminar") ||
      normalizedType.includes("seminarium") ||
      normalizedType === "s"
    )
      return "type-seminar";
    return "type-default";
  };

  // Helper to get display type
  const getDisplayType = (type: string) => {
    if (type.toUpperCase() === "P") return "projekt";
    return type;
  };

  return (
    <div className="timetable-cards-container">
      {dates.map((date) => (
        <div key={date} className="day-card">
          <div className="day-header">
            <h3>
              {date} ({getDayName(date)})
            </h3>
          </div>
          <div className="class-list">
            {groupedByDate[date].length > 0 ? (
              groupedByDate[date].map((entry) => (
                <div
                  key={entry.id}
                  className={`class-item ${getTypeClass(entry.type)}`}
                >
                  <div className="class-time">{entry.time}</div>
                  <div className="class-details">
                    <div className="class-subject">{entry.subject}</div>
                    <div className="class-info">
                      <span>{getDisplayType(entry.type)}</span> |{" "}
                      <span>{entry.room}</span> | <span>{entry.lecturer}</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="no-classes">Brak zajęć w tym dniu.</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TimetableCards;
