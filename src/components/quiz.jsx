import React, { useEffect } from 'react'
import flashcardsData from '../data/flashcards.json';
const quiz = ({ ques }) => {

    

  return (
        <div className="border border-gray-400 h-120 w-full p-4 rounded-lg bg-gray-200">
            <div className="flex items-center justify-center h-100">
                <h1 className="text-3xl font-medium mb-4 text-center">{ques}</h1>
            </div>
        </div>
  )
}

export default quiz
