import { createContext, useState, useEffect } from "react";
import axios from "axios";
import PropTypes from "prop-types";

export const TrafficLightsContext = createContext();

// Початкові дані (Запасний варіант, щоб сайт не був пустим)
const defaultData = [
  { id: "1", color: "#ff0000", description: "Червоний", count: 0 },
  { id: "2", color: "#ffff00", description: "Жовтий", count: 0 },
  { id: "3", "color": "#00ff00", "description": "Зелений", "count": 0 }
];

export const TrafficLightsProvider = ({ children }) => {
  // Одразу ставимо дані, щоб світлофор з'явився миттєво
  const [verticalLights, setVerticalLights] = useState(defaultData);
  const [horizontalLights, setHorizontalLights] = useState(defaultData);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Пробуємо отримати актуальні цифри з сервера
    axios.get("http://localhost:3001/api/lights")
      .then((response) => {
        if (response.data && response.data.vertical) {
            setVerticalLights(response.data.vertical);
            setHorizontalLights(response.data.horizontal);
        }
      })
      .catch((error) => {
        console.warn("Сервер недоступний. Працюємо в автономному режимі.");
        // Нічого страшного, у нас вже є defaultData
      })
      .finally(() => {
        // У будь-якому випадку прибираємо спінер!
        setIsLoading(false);
      });
  }, []);

  const handleLightClick = (type, id) => {
    // Оновлюємо картинку (оптимістично)
    if (type === "vertical") {
      setVerticalLights(prev => prev.map(l => l.id === id ? { ...l, count: l.count + 1 } : l));
    } else {
      setHorizontalLights(prev => prev.map(l => l.id === id ? { ...l, count: l.count + 1 } : l));
    }

    // Пробуємо зберегти на сервер (якщо він є)
    axios.patch(`http://localhost:3001/api/lights/${type}/${id}`)
      .catch(() => console.warn("Не вдалося зберегти (сервер офлайн)"));
  };

  return (
    <TrafficLightsContext.Provider value={{
      verticalLights,
      horizontalLights,
      handleLightClick,
      isLoading
    }}>
      {children}
    </TrafficLightsContext.Provider>
  );
};

TrafficLightsProvider.propTypes = { children: PropTypes.node };