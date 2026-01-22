import { useState } from "react"



export default function TextForm(props) {
    const handleUpClick = () => {
        // console.log("Uppercase was clicked"+ text);
        let newText = text.toUpperCase();
        setText(newText);
    }

    const handleLoClick = () => {
        // console.log("Lowercase was clicked"+ text);
        let newText = text.toLowerCase();
        setText(newText);
    }
    const handleClearClick = () => {
        // console.log("Clear was clicked"+ text);
        let newText = '';
        setText(newText);
    }

    const handleOnChange = (event)=>{
        setText(event.target.value);
    }


    const [text, setText] = useState('');
    return (
        <div>
            <h2>{props.heading}</h2>
            <div className="mb-3">
                <textarea className="form-control" id="myBox" rows="8" onChange={handleOnChange} value={text} name="myText">

                </textarea>
            </div>
            <button className="btn btn-primary mx-2" onClick={handleUpClick}>
                Convert to Uppercase
            </button>
            <button className="btn btn-primary mx-2 my-2" onClick={handleLoClick}>
                Convert to Lowercase
            </button>
            <button className="btn btn-primary mx-2 my-2" onClick={handleClearClick}>
                Clear
            </button>

            <div className="container my-4">
                <h1>Your Text Summary</h1>
                <p>{text.split(" ").length-1} Words, {text.length} Characters, {text.split(/[.!?]+/).filter(sentence=> sentence.trim().length>0).length} Sentences and {text.split(/\n+/).filter(p => p.trim().length > 0).length} Paragraphs</p>
                <p>{text.length - text.split(" ").length-1+2} Characters Without Space</p>
                <p>{0.008*text.split(" ").length} Minutes to read</p>
                <h2>Preview</h2>
                <p className="preview">{text}</p>
            </div>
        </div>
    )
}

