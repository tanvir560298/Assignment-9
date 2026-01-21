import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import { getInstalledApps, removeInstalledApp } from "../utils/installedApps";

const Installations = () => {
  const [installedApps, setInstalledApps] = useState([]);

  // load installed apps once when page loads
  useEffect(() => {
    setInstalledApps(getInstalledApps());
  }, []);

  const handleUninstall = (id, title) => {
    const updated = removeInstalledApp(id); // removes from localStorage
    setInstalledApps(updated); // updates UI
    toast.warn(`${title} uninstalled`);
  };

  // if nothing installed yet
  if (installedApps.length === 0) {
    return (
      <div className="container mx-auto px-4 py-10 text-center">
        <h2 className="text-2xl font-bold">No Installed Apps</h2>
        <p className="text-gray-500 mt-2">
          You haven’t installed anything yet.
        </p>

        <Link to="/apps" className="btn btn-success mt-6">
          Browse Apps
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold">My Installation</h1>
      <p className="text-gray-500 mt-2">
        Installed apps: {installedApps.length}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {installedApps.map((game) => (
  <div key={game.id} className="bg-white shadow rounded-xl p-4">
    <img
      src={game.coverPhoto}
      alt={game.title}
      className="h-40 w-full object-cover rounded-lg"
    />

    <h3 className="mt-3 font-bold text-lg">{game.title}</h3>
    <p className="text-gray-500 text-sm">{game.developer}</p>

    <div className="mt-3 flex justify-between text-sm">
      <span className="badge badge-outline">{game.category}</span>
      <span>⭐ {game.ratings}</span>
    </div>

    <div className="mt-4 flex gap-2">
      <Link to={`/games/${game.id}`} className="btn btn-outline flex-1">
        Details
      </Link>

      <button
        className="btn btn-error flex-1"
        onClick={() => handleUninstall(game.id, game.title)}
      >
        Uninstall
      </button>
    </div>
  </div>
))}

      </div>
    </div>
  );
};

export default Installations;
