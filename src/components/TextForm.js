import React, {useState, useRef} from 'react'

export default function TextForm(props) {
    const [text, setText] = useState(''); 
    const textAreaRef = useRef(null);

    const [findText, setFindText] = useState('');
    const [replaceText, setReplaceText] = useState('');

    const handleOnChange = (event)=>{
        setText(event.target.value) 
    }

    const handleUpClick = ()=>{
        let newText = text.toUpperCase();
        setText(newText)
        props.showAlert("Converted to uppercase!", "success");
    }

    const handleLoClick = ()=>{ 
        let newText = text.toLowerCase();
        setText(newText)
        props.showAlert("Converted to lowercase!", "success");
    }

    const handleClearClick = ()=>{ 
        setText('');
        setFindText('');
        setReplaceText('');
        props.showAlert("Text Cleared!", "success");
    }

    const handleCopy = () => {
        textAreaRef.current?.select();
        navigator.clipboard.writeText(text);
        props.showAlert("Copied to Clipboard!", "success");
    }

    const handleExtraSpaces = () => {
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "));
        props.showAlert("Extra spaces removed!", "success");
    }

    const handleReplaceClick = () => {
        if (!findText) {
            props.showAlert("Cannot find an empty word.", "warning");
            return;
        }
        let newText = text.replaceAll(findText, replaceText);
        setText(newText);
        props.showAlert("Text replaced!", "success");
    }

    const handleDownloadText = () => {
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Textify.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        props.showAlert("File downloading started!", "success");
    }

    // --- NEW FEATURE: Text to Speech ---
    const handleSpeak = () => {
        const utterance = new SpeechSynthesisUtterance(text);
        window.speechSynthesis.speak(utterance);
        props.showAlert("Speaking...", "info");
    };

    // --- NEW FEATURE: Stop Speech ---
    const handleStopSpeak = () => {
        window.speechSynthesis.cancel();
        props.showAlert("Speech stopped.", "info");
    };

    // --- NEW FEATURE: Sort Lines ---
    const handleSortLines = () => {
        let lines = text.split('\n');
        lines.sort();
        let newText = lines.join('\n');
        setText(newText);
        props.showAlert("Lines sorted alphabetically!", "success");
    };

    const wordCount = text.split(/\s+/).filter((element)=>{return element.length!==0}).length;

    return (
        <>
        <div className="container" style={{color: props.mode==='dark'?'white':'#042743'}}> 
            <h1>{props.heading}</h1>
            <div className="mb-3"> 
                <textarea ref={textAreaRef} className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode==='dark'?'#000000':'white', color: props.mode==='dark'?'white':'#042743'}} id="myBox" rows="8"></textarea>
            </div>
            <button disabled={text.length===0} className="btn btn-custom-cyan mx-1 my-1" onClick={handleUpClick}>Convert to Uppercase</button>
            <button disabled={text.length===0} className="btn btn-custom-cyan mx-1 my-1" onClick={handleLoClick}>Convert to Lowercase</button>
            <button disabled={text.length===0} className="btn btn-custom-cyan mx-1 my-1" onClick={handleExtraSpaces}>Remove Extra Spaces</button>
            <button disabled={text.length===0} className="btn btn-custom-cyan mx-1 my-1" onClick={handleSortLines}>Sort Lines</button>
            <button disabled={text.length===0} className="btn btn-custom-cyan mx-1 my-1" onClick={handleCopy}>Copy Text</button>
            <button disabled={text.length===0} className="btn btn-custom-cyan mx-1 my-1" onClick={handleDownloadText}>Download Text</button>
            <button disabled={text.length===0} className="btn btn-custom-cyan mx-1 my-1" onClick={handleSpeak}>Speak</button>
            <button disabled={text.length===0} className="btn btn-custom-cyan mx-1 my-1" onClick={handleStopSpeak}>Stop</button>
            <button disabled={text.length===0} className="btn btn-custom-cyan mx-1 my-1" onClick={handleClearClick}>Clear Text</button>

            <div className="my-3">
                <h2>Find and Replace</h2>
                <div className="d-flex">
                    <input type="text" className="form-control me-2" placeholder="Find" value={findText} onChange={(e) => setFindText(e.target.value)} />
                    <input type="text" className="form-control me-2" placeholder="Replace" value={replaceText} onChange={(e) => setReplaceText(e.target.value)} />
                    <button disabled={text.length===0} className="btn btn-custom-cyan" onClick={handleReplaceClick}>Replace All</button>
                </div>
            </div>

        </div>
        <div className="container my-3" style={{color: props.mode==='dark'?'white':'#042743'}}>
            <h2>Your text summary</h2>
            <p>{wordCount} words and {text.length} characters</p>
            <p>{0.008 * wordCount} Minutes read</p>
            <h2>Preview</h2>
            <p>{text.length>0?text:"Nothing to preview!"}</p>
        </div>
        </>
    )
}