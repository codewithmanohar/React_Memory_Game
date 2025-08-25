import React, { useEffect, useState } from 'react'
 


const MemoryGame = () => {
  const [gridSize, setGridSize] = useState(4);
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);
  const [disabled, setDisabled] = useState(false);
  const [won, setWon] = useState(false);

  const handleGridSizeChange = (e) => {
    const newSize = Math.min(Math.max(2, e.target.value), 10);
    setGridSize(newSize);
  };


  const initializeGame = () => {
    const totalCards = gridSize * gridSize;
    const pairCount = Math.floor(totalCards / 2);
    const numbers = [...Array(pairCount).keys()].map(n => n + 1); 
    const shuffledCards = [...numbers, ...numbers]
      .sort(() => Math.random() - 0.5)
      .slice(0, totalCards)
      .map((number, index) => ({ id: index, number }));
    setCards(shuffledCards);
    setFlipped([]);
    setSolved([]);
    setDisabled(false);
    setWon(false);
  };
  

  useEffect(() => {
    initializeGame();
  }, [gridSize]);

  const checkMatch = (secondId) => {
    const [firstId] = flipped;
    if(cards[firstId].number === cards[secondId].number){
      setSolved([...solved, firstId, secondId]);
      setFlipped([]); 
      setDisabled(false);
    }else{
      setTimeout(() => {
        setFlipped([]);
        setDisabled(false);
      }, 1000);
    }
  }


  const handleClick = (id) => {
    if(disabled || won) return;

    if(flipped.length === 0){ 
      setFlipped([id]);
  }

  if(flipped.length === 1){
    setDisabled(true); 
    if(id != flipped[0]){
      setFlipped([...flipped, id]);
      // check match logic 
      checkMatch(id);
    }else{
      setFlipped([]); 
      setDisabled(false);
    }
  }
};

const isFlipped = (id) => flipped.includes(id) || solved.includes(id);
const isSolved = (id) => solved.includes(id);

useEffect(() => {
  if (solved.length === cards.length) {
    setWon(true);
  }
}, [solved,cards]);

  return (
    <>
    <div className='flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4'>
      <h1 className='text-3xl font-bold '>Memory Game </h1>

        {/* Input */}
        <div className='mb-4'>
          <label htmlFor="gridSize" className='mr-2'>Grid Size : (max 10) </label>
          <input type="number" 
            id='gridSize'
            min="2"
            max="10"
            value={gridSize}
            onChange={handleGridSizeChange}
            className='border-2 border-gray-300 px-2 py-1 rounded-md' />
        </div>
        {/* Game Board */}
        <div
        className={`grid gap-2 mb-4`}
        style={{
          gridTemplateColumns:`repeat(${gridSize}, minmax(0, 1fr))`,
          width:`min(100%, ${gridSize * 5.5}rem)`
        }}>
          {cards.map((card) => {
            return (
             <div 
              key={card.id}
              onClick={() => handleClick(card.id)}
              className={`aspect-square flex items-center justify-center  text-xl font-bold rounded-lg cursor-pointer transition-all duration-300  ${
                isFlipped(card.id) 
                ? isSolved(card.id) 
                  ? 'bg-green-500 text-white' 
                  : 'bg-blue-500 text-white' 
                : 'bg-zinc-200  text-gray-400'
              } `}>{isFlipped(card.id) ? card.number : "?"}</div>
             )
          })}
        </div>
        {/* Result */}
          {won && <div className='mt-4 text-4xl font-bold text-green-600 animate-bounce mb-4'>You Won! 🎉</div>}
        {/* Reset / Play Button  */}
        <button onClick={initializeGame} className={` mt-4  text-white rounded transition-colors px-4 py-2 ${won ? 'bg-blue-500 hover:bg-blue-600' : 'bg-zinc-500 hover:bg-grey-600'}`}>
          {won ? "Play Again" : "Reset"}
        </button>
    </div>
    
    </>
  )
}

export default MemoryGame


// import { useRef, useState } from "react"


// const MemoryGame = () => {
//     const [grid , setGrid] = useState(4);
//     const inputRef = useRef();
//   return (
//     <>
//         <div className="bg-zinc-900 h-[100vh] text-zinc-200">
//             <h1 className="text-3xl text-center py-10 font-semibold">React Memory Game 🎯</h1>

//             <div>
//                 <span>Grid : </span>
//                 <input 
//                     ref={inputRef} onChange={() => setGrid(inputRef.current.value)}  
//                     type="text"
//                     className="bg-zinc-500 text-center w-10" />
//             </div>
//             <div className={`grid grid-cols-4 gap-5 m-auto  `}>
//                 <div className="bg-zinc-800 p-10 text-center hover:bg-zinc-700 rounded-md size-28 ">H</div>
//                 <div className="bg-zinc-800 p-10 text-center hover:bg-zinc-700 rounded-md size-28 ">H</div>
//                 <div className="bg-zinc-800 p-10 text-center hover:bg-zinc-700 rounded-md size-28 ">H</div>
//                 <div className="bg-zinc-800 p-10 text-center hover:bg-zinc-700 rounded-md size-28 ">H</div>
//                 <div className="bg-zinc-800 p-10 text-center hover:bg-zinc-700 rounded-md size-28 ">H</div>
//             </div>
//         </div>
//     </>
//   )
// }

// export default MemoryGame
