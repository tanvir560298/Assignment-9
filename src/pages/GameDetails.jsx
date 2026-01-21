import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import gamesData from "../data/games.json";
import { toast } from "react-toastify";

import { getInstalledApps, isAppInstalled, addInstalledApp } from "../utils/installedApps";

const GameDetails = () => {
  const { id } = useParams(); // string
  const game = gamesData.find((g) => g.id === id); // ✅ string compare

  const [installedApps, setInstalledApps] = useState([]);

  useEffect(() => {
    setInstalledApps(getInstalledApps());
  }, []);

  const installed = isAppInstalled(id); 

  const handleInstall = () => {
    if (!game) return;

    if (installed) {
      toast.info("Already installed!");
      return;
    }

    const updated = addInstalledApp(game);
    setInstalledApps(updated);
    toast.success(`${game.title} installed successfully!`);
  };

  if (!game) {
    return (
      <div className="container mx-auto px-4 py-10 text-center">
        <h2 className="text-2xl font-bold">Game Not Found</h2>
        <p className="text-gray-500 mt-2">This game doesn’t exist.</p>
        <Link to="/games" className="btn btn-success mt-6">
          Back to Games
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/games" className="link link-success">
        ← Back to Games
      </Link>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="bg-white rounded-xl p-6 shadow">
          <img
            src={game.coverPhoto}
            alt={game.title}
            className="w-full max-w-md mx-auto object-cover rounded-xl"
          />
        </div>

        <div className="bg-white rounded-xl p-6 shadow">
          <h1 className="text-3xl font-bold">{game.title}</h1>
          <p className="text-gray-500 mt-2">Developer: {game.developer}</p>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="bg-base-200 rounded-lg p-4">
              <p className="text-sm text-gray-500">Category</p>
              <p className="text-xl font-bold">{game.category}</p>
            </div>

            <div className="bg-base-200 rounded-lg p-4">
              <p className="text-sm text-gray-500">Rating</p>
              <p className="text-xl font-bold">{game.ratings}</p>
            </div>
          </div>

          <a
            href={game.downloadLink}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline w-full mt-4"
          >
            Download Link
          </a>

          <button
            className={`btn mt-4 w-full ${installed ? "btn-disabled" : "btn-success"}`}
            disabled={installed}
            onClick={handleInstall}
          >
            {installed ? "Installed" : "Install"}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow mt-8">
        <h2 className="text-xl font-bold mb-2">Description</h2>
        <p className="text-gray-600 leading-relaxed">{game.description}</p>
      </div>
    </div>
  );
};

export default GameDetails;
