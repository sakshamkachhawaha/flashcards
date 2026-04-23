import React from 'react'
import flashcardsData from '../data/flashcards.json';

const progressbar = ({ count, total }) => {
  const progress = (flashcardsData[count].id / flashcardsData.length) * 100;

  return (
    <div className="w-full border border-gray-400 rounded-2xl p-2 bg-gray-100">
      
      <div className="flex justify-between text-sm mb-1 px-1">
        <span>{progress.toFixed(0)}%</span>
        <span>{flashcardsData[count].id} of {total}</span>
      </div>

      <div className="w-full h-3 bg-gray-300 rounded-full overflow-hidden">
        <div
          className="h-full bg-gray-500 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        >
        </div>
      </div>

    </div>
  )
}

export default progressbar
