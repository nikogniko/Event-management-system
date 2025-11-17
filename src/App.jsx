import React, { useState } from "react";
// Імпортуємо дані
import { initialEvents } from "./data/eventsData.js";

// Імпортуємо наші нові компоненти
import EventFilter from "./components/EventFilter.jsx";
import EventForm from "./components/EventForm.jsx";
import EventList from "./components/EventList.jsx";

// --- Головний компонент Додатку (App) ---
function App() {
  // Стан для списку подій (бере початкові дані з файлу)
  const [events, setEvents] = useState(initialEvents);
  // Стан для дати у фільтрі
  const [filterDate, setFilterDate] = useState("");

  // Стан для логіки згортання форми (за замовчуванням згорнуто)
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Функція для додавання нової події (просто в стан)
  const addEvent = (newEvent) => {
    // Додаємо нову подію до списку
    setEvents((prevEvents) => [...prevEvents, newEvent]);

    // Автоматично згортаємо форму після додавання
    setIsFormOpen(false);
  };

  return (
    <div className="min-h-screen text-white p-4 sm:p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-blue-300">
          Система управління подіями
        </h1>

        {/* Секція Додавання Події (тепер згортається) */}
        <section className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-xl mb-6">
          {/* Клікабельний заголовок для згортання/розгортання */}
          <button
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="flex justify-between items-center w-full"
          >
            {/* Заголовок (змінює колір) */}
            <h2
              className={`text-2xl font-semibold transition-colors ${
                isFormOpen ? "text-white" : "text-gray-400"
              }`}
            >
              Додати нову подію
            </h2>

            {/* Стрілка (обертається та змінює колір) */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className={`w-5 h-5 transition-transform ${
                isFormOpen ? "rotate-90" : "text-gray-400"
              }`}
            >
              <path
                fillRule="evenodd"
                d="M7.21 14.77a.75.75 0 0 1 .02-1.06L11.168 10 7.23 6.29a.75.75 0 1 1 1.04-1.08l4.5 4.25a.75.75 0 0 1 0 1.08l-4.5 4.25a.75.75 0 0 1-1.06-.02Z"
                clipRule="evenodd"
              />
            </svg>
          </button>

          {/* Форма (з'являється при isFormOpen === true) */}
          {isFormOpen && (
            <div className="mt-4">
              {/* EventForm.jsx генерує 'id' через Date.now() */}
              <EventForm addEvent={addEvent} />
            </div>
          )}
        </section>

        {/* Центральний блок: Каталог Подій */}
        <main className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-xl">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-4">
            <h2 className="text-2xl font-semibold">Список Подій</h2>
            <EventFilter
              filterDate={filterDate}
              setFilterDate={setFilterDate}
            />
          </div>

          <EventList events={events} filterDate={filterDate} />
        </main>
      </div>
    </div>
  );
}

export default App;
