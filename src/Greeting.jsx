// src/Greeting.jsx
import React from 'react';

// 'props' is an object that holds data passed from the parent component
function Greeting(props) {
    return (
        <div style={{ border: '2px solid #646cff', padding: '10px', borderRadius: '8px', margin: '10px 0' }}>
            <h2>Hello, {props.name || "Stranger"}! 👋</h2>
            <p>Welcome to your first React application.</p>
        </div>
    );
}

export default Greeting;