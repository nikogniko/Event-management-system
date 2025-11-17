import React, { useState } from "react";

// Компонент Форми Додавання
function EventForm({ addEvent }) {
  // Локальний стан для введених даних
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState(""); // Додано стан для часу
  const [location, setLocation] = useState(""); // Додано стан для місця
  const [description, setDescription] = useState("");

  // Обробник для додавання події
  const handleSubmit = (event) => {
    event.preventDefault(); // Запобігаємо перезавантаженню сторінки

    // Оновлена перевірка на заповнення всіх полів
    if (!name || !date || !time || !location || !description) {
      // alert() - це погано, але для лаби швидко
      // Краще зробити кастомний
      console.error("Будь ласка, заповніть усі поля!");
      return;
    }

    // Створення нової події з новими полями
    const newEvent = {
      id: Date.now(), // Унікальний ідентифікатор
      name,
      date,
      time,
      location,
      description,
    };

    addEvent(newEvent); // Додаємо подію через функцію з пропсів

    // Очищення форми
    setName("");
    setDate("");
    setTime("");
    setLocation("");
    setDescription("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      {/* Поле Назви */}
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Назва події"
        className="bg-gray-700 p-2 rounded-lg text-white md:col-span-2"
        aria-label="Назва події"
      />

      {/* Поле Дати */}
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="bg-gray-700 p-2 rounded-lg text-white"
        aria-label="Дата події"
      />

      {/* Поле Часу */}
      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        className="bg-gray-700 p-2 rounded-lg text-white"
        aria-label="Час події"
      />

      {/* Поле Місця */}
      <input
        type="text"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        placeholder="Місце події (напр. 'Палац Спорту, Київ')"
        className="bg-gray-700 p-2 rounded-lg text-white md:col-span-2"
        aria-label="Місце події"
      />

      {/* Поле Опису */}
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Опис події"
        rows={4}
        className="bg-gray-700 p-2 rounded-lg text-white md:col-span-2"
        aria-label="Опис події"
      />

      {/* Кнопка */}
      <button
        type="submit"
        className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg md:col-span-2"
      >
        Додати подію
      </button>
    </form>
  );
}

export default EventForm;
