import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <div className="navbar bg-base-300 rounded-box mb-8 shadow-lg">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl text-primary">🚦 TrafficLights</a>
      </div>
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1 gap-2">
          <li><NavLink to="/" className={({isActive}) => isActive ? "active font-bold" : ""}>Головна</NavLink></li>
          <li><NavLink to="/vertical" className={({isActive}) => isActive ? "active font-bold" : ""}>Вертикальний</NavLink></li>
          <li><NavLink to="/horizontal" className={({isActive}) => isActive ? "active font-bold" : ""}>Горизонтальний</NavLink></li>
        </ul>
      </div>
    </div>
  );
};

export default Header;