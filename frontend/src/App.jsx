import axios from "axios";
import { useState } from "react"
import QRCode from "react-qr-code"
import QRCodeGenerator from "qrcode";


const API_BASE_URL=import.meta.env.VITE_BACKEND_URL;
function App() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [qrImage, setQrImage] = useState("");
  const [loading, setLoading] = useState(false);
  const handleshort=async()=>{
    if(!url) return;

    try {
      const res= await axios.post(`${API_BASE_URL}/shortened`,{
        originalUrl:url,
      });

      const newShortUrl =res.data.shortUrl;
      setShortUrl(newShortUrl);
      setCopied(false);

      const qr=await QRCodeGenerator.toDataUrl(newShortUrl);
      setQrImage(qr);
    } catch (err) {
      console.log(err);
      
      
      
    }
    finally{
      setLoading(false)
    }
    
  };
  const handleCopy=()=>{
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(()=> setCopied(false),2000);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-black p-6">
      
      <div className="w-full max-w-3xl bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 text-white">
        
        <h1 className="text-5xl font-extrabold text-center mb-6 tracking-wide">
          Short<span className="text-pink-400">Link</span>
        </h1>
  
        <p className="text-center text-gray-300 mb-8">
          Paste your long URL and get a short link with QR code
        </p>
  
        {/* Input & Button */}
        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="https://example.com/very/long/url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full px-4 py-3 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
  
          <button
            onClick={handleshort}
            disabled={loading}
            className="w-full py-3 rounded-lg font-semibold bg-pink-500 hover:bg-pink-600 transition duration-300 disabled:opacity-50"
          >
            {loading ? "Shortening..." : "Generate Short Link"}
          </button>
        </div>
  
        {/* Result Section */}
        {shortUrl && (
          <div className="mt-10 border-t border-white/20 pt-8 flex flex-col items-center gap-4">
            
            <p className="text-gray-300">Your Short URL</p>
  
            <a
              href={shortUrl}
              target="_blank"
              rel="noreferrer"
              className="text-lg font-medium text-pink-400 hover:underline break-all"
            >
              {shortUrl}
            </a>
  
            <button
              onClick={handleCopy}
              className={`w-full py-2 rounded-lg font-medium transition ${
                copied
                  ? "bg-green-500 text-black"
                  : "bg-indigo-500 hover:bg-indigo-600"
              }`}
            >
              {copied ? "Copied ✔" : "Copy to Clipboard"}
            </button>
  
            {/* QR Code */}
            <div className="mt-6 bg-white p-4 rounded-xl">
              <p className="text-center text-gray-700 font-semibold mb-2">
                Scan QR Code
              </p>
              <QRCode value={shortUrl} size={170} />
            </div>
  
            {/* Download Button */}
            {qrImage && (
              <a
                href={qrImage}
                download="shortlink-qr.png"
                className="mt-4 w-full text-center py-2 rounded-lg bg-purple-500 hover:bg-purple-600 transition"
              >
                Download QR Code
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
  
}

export default App
