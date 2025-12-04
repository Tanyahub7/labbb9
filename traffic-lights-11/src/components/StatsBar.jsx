import { useContext } from "react";
import { TrafficLightsContext } from "../context/TrafficLightsContext";

const StatsBar = () => {
  const { verticalLights, horizontalLights } = useContext(TrafficLightsContext);

  const renderStat = (title, data) => (
    <div className="stat place-items-center">
      <div className="stat-title font-bold text-lg">{title}</div>
      <div className="flex gap-2 mt-2">
        {data.map(l => (
          <div key={l.id} className="badge badge-lg p-3 font-bold text-black" style={{ backgroundColor: l.color }}>
            {l.count}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="stats stats-vertical lg:stats-horizontal shadow bg-base-200 w-full max-w-4xl mb-6">
      {renderStat("Вертикальний", verticalLights)}
      {renderStat("Горизонтальний", horizontalLights)}
    </div>
  );
};

export default StatsBar;