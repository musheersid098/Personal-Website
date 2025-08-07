import { useState } from 'react';

function Resume() {
  const [authorized, setAuthorized] = useState(false);
  const [input, setInput] = useState("");

  const correctPassword = "@PinkMagnolia05";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input === correctPassword) {
      setAuthorized(true);
    } else {
      alert("Incorrect password.");
      setInput("");
    }
  };

  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      {authorized ? (
        <>
          <h1>Resume Page</h1>
          <p>
            The following document is my resume. Feel free to contact me if you have any questions!
          </p>
          <div className="pdf-container">
            <iframe
              src="/Musheer_Siddiqui_Resume_Jul2025_psite.pdf"
              width="100%"
              height="800px"
              title="My Resume"
              style= {{ border: '1px solid #000', borderRadius: '8px'}}
            />
          </div>
        </>
      ) : (
        <>
        <div style={{ marginTop: '150px'}}>
            <h1 style={{ marginBottom: '20px' }}>Resume Page</h1>  {}
          <form onSubmit={handleSubmit}>
            <label>
              Enter the Password to Access my Resume! :{" "}
              <input
                type="password"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                style={{
                  padding: '8px',
                  borderRadius: '5px',
                  border: '1px solid #000',
                }}
              />
            </label>
            <button type="submit" style={{ 
              marginLeft: '10px',
              padding: '8px 16px',
                backgroundColor: '#4A90E2', // blue
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                transition: 'background-color 0.3s',
             }}
              onMouseOver={(e) => (e.target.style.backgroundColor = '#357ABD')}
              onMouseOut={(e) => (e.target.style.backgroundColor = '#4A90E2')}
             >
              Submit
            </button>
          </form>
          </div>
          <p> If you do not have the password, email me at musheersid098@gmail.com with Subject: "Resume Page Password"</p>
        </>
      )}
    </div>
  );
}

export default Resume;
