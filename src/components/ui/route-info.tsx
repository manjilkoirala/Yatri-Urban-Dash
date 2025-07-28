import { Route } from "@/interfaces/routes";
import { MapPin } from "lucide-react";

function RouteInfo({ route, title }: { route: Route; title?: string }) {
  console.log("RouteInfo component rendered with route:", route);
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-x-2">
        <MapPin className="text-blue-500" />
        {title || "Route Information"}
      </h3>

      {/* Basic Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <p className="text-sm font-medium text-gray-500">Route Name</p>
          <p className="text-gray-900">{route.name}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Route ID</p>
          <p className="text-gray-900">{route.id}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Number of Stops</p>
          <p className="text-gray-900">{route.stops?.length || 0}</p>
        </div>
      </div>

      {/* Stops List */}
      <div className="mb-6">
        <p className="text-sm font-medium text-gray-500 mb-2">Stops</p>
        <ul className="list-disc ml-5 space-y-1 text-gray-800 text-sm">
          {route.stops?.map((stop, index) => (
            <li key={index}>
              {stop.name} ({stop.gps})
            </li>
          ))}
        </ul>
      </div>

      {/* Fare Matrix */}
      {/* Fare List */}
      <div>
        <p className="text-sm font-medium text-gray-500 mb-2">
          Fares Between Stops
        </p>
        <ul className="list-disc ml-5 space-y-1 text-gray-800 text-sm">
          {route.stops?.map((fromStop, i) =>
            route.stops?.map((toStop, j) => {
              if (i < j && route.fares?.[i]?.[j] !== undefined) {
                return (
                  <li key={`${i}-${j}`}>
                    {fromStop.name} to {toStop.name} = Rs. {route.fares[i][j]}
                  </li>
                );
              }
              return null;
            }),
          )}
        </ul>
      </div>
    </div>
  );
}

export { RouteInfo };
