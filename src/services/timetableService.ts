import type { TimetableEntry } from "../types/timetable";

const BASE_URL = import.meta.env.VITE_BASE_URL || "https://localhost:7254";

export const timetableService = {
  async getTimetable(): Promise<TimetableEntry[]> {
    const response = await fetch(`${BASE_URL}/timetable`);
    if (!response.ok) {
      throw new Error(`Failed to fetch timetable: ${response.statusText}`);
    }
    return response.json();
  },

  async getGroupTimetable(group: string): Promise<TimetableEntry[]> {
    const response = await fetch(
      `${BASE_URL}/timetable/group/${encodeURIComponent(group)}`,
    );
    if (!response.ok) {
      throw new Error(
        `Failed to fetch group timetable: ${response.statusText}`,
      );
    }
    return response.json();
  },

  async getGroupWeekendTimetable(
    group: string,
    date: string,
  ): Promise<TimetableEntry[]> {
    const response = await fetch(
      `${BASE_URL}/timetable/group/${encodeURIComponent(group)}/weekend/${encodeURIComponent(date)}`,
    );
    if (!response.ok) {
      throw new Error(
        `Failed to fetch weekend timetable: ${response.statusText}`,
      );
    }
    return response.json();
  },
};
