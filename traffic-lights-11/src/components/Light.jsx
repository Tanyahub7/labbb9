import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { useState } from "react";

const Light = ({ color, onClick }) => {
  const [isBlinking, setIsBlinking] = useState(false);

  const handleClick = () => {
    onClick();
    setIsBlinking(true);
  };

  return (
    <motion.div
      onClick={handleClick}
      animate={isBlinking ? { scale: [1, 1.2, 1], filter: "brightness(2)" } : {}}
      transition={{ duration: 0.5 }}
      onAnimationComplete={() => setIsBlinking(false)}
      
      // КЛАСИ TAILWIND:
      className="w-24 h-24 rounded-full border-4 border-base-content cursor-pointer shadow-xl hover:opacity-80 transition-opacity"
      
      style={{ backgroundColor: color }} // Колір лишаємо в style, бо він змінний
    />
  );
};

Light.propTypes = {
  color: PropTypes.string.isRequired,
  onClick: PropTypes.func.isRequired
};

export default Light;