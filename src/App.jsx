import React, { useEffect } from 'react'
import Progressbar from './components/progressbar'
import Quiz from './components/quiz'
import { GrPrevious } from "react-icons/gr";
import { GrNext } from "react-icons/gr";
import { useState } from 'react';
import flashcardsData from './data/flashcards.json';

const App = () => {

    const [ques, setQues] = useState(flashcardsData[0].question)
    const [count, setCount] = useState(0)
    const [show, setShow] = useState("Show Answer")
    const [check, setCheck] = useState(false)
    const total=20;
    const nextFunction = () => {
        if (count<19){
        setCount(count + 1)
        }
        else if (count===19){
            setCount(0)
        }

    }
    const prevFunction =()=>{
        if (count>0){
            setCount(count-1)
        }
    }

    const showAnswerFunction = () => {
       if (check===false){
        setQues(flashcardsData[count].answer)
        setShow("Hide Answer")
        setCheck(true)
       }
       else{
        setQues(flashcardsData[count].question)
        setShow("Show Answer")
        setCheck(false)
       }

    }

    useEffect(function(){
      setQues(flashcardsData[count].question)
    },[count])

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="w-210 h-190 bg-gray-100 p-8 rounded-lg shadow-lg gap-5 flex flex-col">
          <h1 className="text-black font-bold text-4xl ">Flash Cards</h1>
          <Progressbar total={total} count={count} />
          <Quiz ques={ques} />
          <div className="border border-gray-400 h-20 w-full p-2 rounded-lg bg-gray-100">
              <div className="flex items-center justify-between h-full gap-4">
                  <button onClick={prevFunction} className="bg-gray-200 text-black px-6 py-3 cursor-pointer rounded hover:bg-blue-400 font-bold duration-600 ml-2 flex gap-2 flex-row"><GrPrevious className='w-5 mt-1 h-5' /><span className='text-lg'>Previous</span></button>
                  <button onClick={showAnswerFunction} className="cursor-pointer"><h1 className='text-lg font-bold '>{show}</h1></button>
                  <button onClick={nextFunction} className="bg-gray-200 text-black px-6 py-3 cursor-pointer rounded hover:bg-green-600 font-bold duration-600 mr-2 flex gap-2 flex-row"><span className='text-lg'>Next</span><GrNext className='w-5 mt-1 h-5' /></button>
              </div>
          </div>
      </div>
    </div>
  )
}

export default App
