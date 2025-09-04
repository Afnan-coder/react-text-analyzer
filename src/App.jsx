import React from 'react'
import './Wordscounter.css'
import { useState, useRef } from 'react'

const App = () => {

  const [wordsCount, setwordsCount] = useState(0)
  const [sentenceCount, setsentenceCount] = useState(0)
  const textRef = useRef()

  const handleChange = (e) => {
    const text = e.target.value;

    // count numbers of characters without white spaces
    setwordsCount(text.trim().length)

    // Count sentences (split by . ? !)
    const sentences = text.split(/[.?!]/).map(s => s.trim()).filter(Boolean)
    setsentenceCount(sentences.length);
  }

  const handleDelete = () => {
    setwordsCount(0)
    setsentenceCount(0)
    textRef.current.value = ""
  }

  return (
    <div className='Container'>
      
      <div className="Container_middle">
        <div className="right">
          <textarea ref={textRef} onChange={handleChange} className='text-input' rows="6" placeholder='Type of paste your text here...'></textarea>
          <div className="button_div">
            <button onClick={handleDelete} className='button-65'>Delete</button>
          </div>
        </div>

        {/* left section */}
        <div className="left">
          <div className="Container_middle_para">
            <h1>Results</h1>
          </div>

          <div className="flex-container">
            <div> <p><strong>Characters:</strong> {wordsCount}</p></div>
            <div> <p><strong>Sentences:</strong> {sentenceCount}</p></div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default App
