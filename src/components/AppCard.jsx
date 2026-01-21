import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const AppCard = ({ game, isInstalled, onInstall }) => {
  if (!game) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white shadow rounded-xl p-4"
    >
      <Link to={`/games/${game.id}`} className="block">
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
      </Link>

      <button
        className={`btn w-full mt-4 ${
          isInstalled ? "btn-disabled" : "btn-success"
        }`}
        disabled={isInstalled}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onInstall(game);
        }}
      >
        {isInstalled ? "Installed" : "Install"}
      </button>
    </motion.div>
  );
};

export default AppCard;
