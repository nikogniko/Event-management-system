import React from "react";

// Компонент Фільтра
function EventFilter({ filterDate, setFilterDate }) {
  // Обробник для зміни дати
  const handleDateChange = (event) => {
    setFilterDate(event.target.value); // Оновлюємо стан фільтра
  };

  // Обробник для скидання фільтра
  const handleReset = () => {
    setFilterDate(""); // Очищаємо стан фільтра
  };

  return (
    // Контейнер для поля вводу та хрестика
    <div className="flex items-center gap-2">
      <input
        type="date"
        value={filterDate} // Прив'язуємо до стану
        onChange={handleDateChange} // Викликаємо обробник при зміні
        // 'w-[130px]' - коли дата є
        // 'w-[45px]' - коли дати немає (тільки іконка)
        // 'transition-all' - для плавного ефекту
        className={`
          bg-gray-700 p-2 rounded-lg text-white
          transition-all duration-200
          ${filterDate ? "w-[130px]" : "w-[36px]"}
        `}
        aria-label="Фільтрувати за датою"
      />

      {/* Кнопка "Скинути" (хрестик) 
        З'являється ТІЛЬКИ якщо filterDate не порожній 
      */}
      {filterDate && (
        <button
          onClick={handleReset}
          className="p-1 text-gray-400 hover:text-white rounded-full bg-gray-600 hover:bg-gray-500 transition-colors"
          aria-label="Скинути фільтр"
          title="Скинути фільтр"
        >
          {/* Іконка "хрестик" (SVG) */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-5 h-5"
          >
            <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
          </svg>
        </button>
      )}
    </div>
  );
}

export default EventFilter;
