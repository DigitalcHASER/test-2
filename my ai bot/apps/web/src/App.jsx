import React, { useState } from 'react';
import Editor from '@monaco-editor/react';

export default function App() {
  const [code, setCode] = useState('print("Hello from AI Coder")\n');
  const [prompt, setPrompt] = useState('Write a Python function to fetch a URL and parse JSON');
  const [result, setResult] = useState('');

  async function askAI() {
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, code }),
    });
    const data = await res.json();
    if (data.generatedCode) setCode(data.generatedCode);
    if (data.info) setResult(data.info);
  }

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <div style={{ width: '65%', borderRight: '1px solid #ddd' }}>
        <Editor
          height="100%"
          defaultLanguage="python"
          value={code}
          onChange={setCode}
        />
        <div style={{ padding: 8 }}>
          <input value={prompt} onChange={(e) => setPrompt(e.target.value)} style={{ width: '60%', marginRight: 8 }} />
          <button onClick={askAI}>Ask AI</button>
        </div>
      </div>
      <div style={{ width: '35%', padding: 12 }}>
        <h3>AI Output</h3>
        <pre style={{ whiteSpace: 'pre-wrap' }}>{result}</pre>
      </div>
    </div>
  );
}
