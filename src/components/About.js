import React from 'react'

export default function About(props) {

    // Centralized style object based on the mode prop
    let myStyle = {
        color: props.mode === 'dark' ? 'white' : '#000000',
        backgroundColor: props.mode === 'dark' ? '#000000' : 'white',
        border: '1px solid',
        borderColor: props.mode === 'dark' ? 'white' : '#dee2e6'
    }

    return (
        <div className="container" style={{color: props.mode === 'dark' ? 'white' : '#000000'}}>
            <h1 className="my-3">About Textify</h1>
            <div className="accordion" id="accordionExample">
                <div className="accordion-item" style={myStyle}>
                    <h2 className="accordion-header" id="headingOne">
                    <button className="accordion-button" type="button" style={myStyle} data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                        <strong>What is Textify?</strong>
                    </button>
                    </h2>
                    <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                        <div className="accordion-body">
                            Textify is a free, web-based utility designed to help you analyze and manipulate your text efficiently. Whether you need to convert case, remove extra spaces, or get a summary of your text's word and character count, Textify provides the tools you need in a clean, simple interface.
                        </div>
                    </div>
                </div>
                <div className="accordion-item" style={myStyle}>
                    <h2 className="accordion-header" id="headingTwo">
                    <button className="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                        <strong>What are the features?</strong>
                    </button>
                    </h2>
                    <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                        <div className="accordion-body">
                            Textify offers a wide range of features to manipulate your text, including:
                            <ul>
                                <li>Case Conversion (Uppercase and Lowercase)</li>
                                <li>Find and Replace</li>
                                <li>Text-to-Speech</li>
                                <li>Alphabetical Sorting</li>
                                <li>Extra Space Removal</li>
                                <li>Text & Word Count Analysis</li>
                                <li>Download Text as .txt File</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="accordion-item" style={myStyle}>
                    <h2 className="accordion-header" id="headingThree">
                    <button className="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                        <strong>Browser Compatibility</strong>
                    </button>
                    </h2>
                    <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                        <div className="accordion-body">
                            This application is designed to work seamlessly in modern web browsers like Google Chrome, Firefox, Safari, and Microsoft Edge. It's built with responsive design in mind, ensuring a great user experience on both desktop and mobile devices. All text processing is done securely within your browser.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

