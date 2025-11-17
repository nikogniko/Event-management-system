import React from "react";

// --- Допоміжна функція для форматування дати ---
function formatDate(isoDate) {
  if (!isoDate) return "";
  try {
    const [year, month, day] = isoDate.split("-");
    return `${day}.${month}.${year}`;
  } catch (error) {
    console.error("Помилка форматування дати:", error);
    return isoDate;
  }
}
// ---------------------------------------------

// Компонент Списку Подій
function EventList({ events = [], filterDate }) {
  // --- 1. СОРТУВАННЯ ---
  // Створюємо копію масиву та сортуємо його за датою (від найранішої до найпізнішої)
  // Ми використовуємо localeCompare, оскільки дати у форматі "РРРР-ММ-ДД"
  const sortedEvents = [...events].sort((a, b) => a.date.localeCompare(b.date));

  // --- 2. ФІЛЬТРАЦІЯ ---
  // Тепер фільтруємо вже відсортований список
  const filteredEvents = filterDate
    ? sortedEvents.filter((event) => event.date === filterDate)
    : sortedEvents;

  // Якщо подій немає, показуємо повідомлення
  if (filteredEvents.length === 0) {
    return (
      <div className="text-gray-400 text-center p-4 border-2 border-dashed border-gray-700 rounded-lg">
        Подій не знайдено...
      </div>
    );
  }

  // Відображаємо список подій
  return (
    <div className="grid gap-4">
      {filteredEvents.map((event) => (
        <div
          key={event.id}
          className="bg-gray-700 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          {/* Назва події */}
          <h3 className="text-xl font-bold text-blue-300">{event.name}</h3>

          {/* Контейнер для дати, часу та місця */}
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-gray-400 mt-2">
            {/* Дата */}
            <div className="flex items-center gap-1.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-4 h-4"
              >
                <path
                  fillRule="evenodd"
                  d="M4 2.5A2.5 2.5 0 0 0 1.5 5v10A2.5 2.5 0 0 0 4 17.5h12A2.5 2.5 0 0 0 18.5 15V5A2.5 2.5 0 0 0 16 2.5H4ZM4 4h12a.5.5 0 0 1 .5.5v1A.5.5 0 0 1 16 6H4a.5.5 0 0 1-.5-.5v-1A.5.5 0 0 1 4 4Zm.5 3h11a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 .5-.5Z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{formatDate(event.date)}</span>
            </div>

            {/* Час */}
            <div className="flex items-center gap-1.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-4 h-4"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm.75-13a.75.75 0 0 0-1.5 0v5c0 .414.336.75.75.75h4a.75.75 0 0 0 0-1.5h-3.25V5Z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{event.time}</span>
            </div>

            {/* Місце */}
            <div className="flex items-center gap-1.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-4 h-4"
              >
                <path d="M10 2c-4.418 0-8 3.582-8 8s8 10 8 10 8-5.582 8-10-3.582-8-8-8Zm0 11.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Z" />
              </svg>
              <span>{event.location}</span>
            </div>
          </div>

          {/* Опис */}
          <p className="text-gray-300 mt-3">{event.description}</p>
        </div>
      ))}
    </div>
  );
}

export default EventList;
