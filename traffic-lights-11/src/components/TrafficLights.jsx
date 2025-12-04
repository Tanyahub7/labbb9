import { useContext } from "react";
import { TrafficLightsContext } from "../context/TrafficLightsContext";
import { motion } from "framer-motion";
import Light from "./Light";
import PropTypes from "prop-types";

const TrafficLights = ({ type, isHorizontal }) => {
  const { verticalLights, horizontalLights, handleLightClick, isLoading } = useContext(TrafficLightsContext);

  if (isLoading) return <span className="loading loading-spinner loading-lg text-primary"></span>;

  const lights = type === "vertical" ? verticalLights : horizontalLights;

  if (!lights) return <div className="alert alert-error">Помилка завантаження даних</div>;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }} 
      animate={{ opacity: 1, y: 0 }}
      // КЛАСИ DAISYUI: Card, bg-neutral
      className={`card bg-neutral text-neutral-content p-8 shadow-2xl flex ${isHorizontal ? 'flex-row' : 'flex-col'} gap-6 items-center`}
    >
      {lights.map((light) => (
        <Light 
            key={light.id} 
            color={light.color} 
            onClick={() => handleLightClick(type, light.id)}
        />
      ))}
    </motion.div>
  );
};

TrafficLights.propTypes = {
  type: PropTypes.string.isRequired,
  isHorizontal: PropTypes.bool.isRequired
};

export default TrafficLights;