import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { FiDownload, FiCopy, FiCheck, FiX } from "react-icons/fi";
import { BsQrCode } from "react-icons/bs";
import Footer from "./components/Footer";

function App() {
  const [intputText, setInputText] = useState("");
  const [copied, setCopied] = useState(false);

  const isValidUrl = (str) => {
    return /^https:\/\/.+/i.test(str);
  };

  const handleDownload = () => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return;

    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "qr-code.png";
    link.click();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(intputText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy Failed", err);
    }
  };

  const handleClear = () => {
    setInputText("");
  };

  return (
    <>
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-rose-400 to-indigo-400">
        <div
          className="w-full max-w-md p-8 bg-white rounded-3xl shadow-lg shadow-black/40 hover:shadow-2xl flex flex-col
         items-center hover:scale-105 transition-all ease-in-out duration-400"
        >
          <div className="flex flex-col items-center mb-6">
            <div className="w-18 h-18 flex items-center justify-center rounded-full bg-gradient-to-r from-rose-400 to-indigo-400">
              <BsQrCode className="w-10 h-10 text-white " />
            </div>
            <h1 className="text-xl font-semibold text-gray-800 mb-1">
              QR code generator
            </h1>
            <p className="text-gray-500 text-sm">
              Enter a url to generate a QR code
            </p>
          </div>

          <textarea
            value={intputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Enter url..."
            className="w-full mb-5 px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg 
            focus:ring-2 focus:ring-blue-400 outline-none resize-none text-gray-700 placeholder-gray-400 shadow-sm transition duration-400"
          />

          {!isValidUrl(intputText) && intputText.trim() && (
            <p className="text-red-500 text-sm mb-3">
              URL must start with https://
            </p>
          )}

          <div className="mb-5 flex items-center justify-center w-full">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm flex items-center justify-center p-4 min-h-[200px] w-full">
              {isValidUrl(intputText) ? (
                <QRCodeCanvas
                  value={intputText}
                  size={200}
                  className="rounded"
                />
              ) : (
                <BsQrCode className="w-16 h-16 mb-2 text-gray-300" />
              )}
            </div>
          </div>

          <div className="flex sm:flex-row flex-col w-full gap-3 mb-2">
            <button
              onClick={handleDownload}
              disabled={!isValidUrl(intputText)}
              className="flex-1 flex items-center justify-center gap-2 rounded-lg px-4 py-2 bg-blue-500 text-white hover:bg-blue-600 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <FiDownload className="w-4 h-4" />
              Download
            </button>

            <button
              onClick={handleCopy}
              disabled={!isValidUrl(intputText)}
              className="flex-1 flex items-center justify-center gap-2 rounded-lg px-4 py-2 bg-gray-300 text-gray-700 hover:bg-gray-400 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition cursor-pointer"
            >
              {copied ? (
                <FiCheck className="w-4 h-4 text-green-500" />
              ) : (
                <FiCopy className="w-4 h-4" />
              )}
              {copied ? "Copied!" : "Copy"}
            </button>

            <button
              onClick={handleClear}
              disabled={!intputText.trim()}
              className="flex-1 flex items-center justify-center gap-2 rounded-lg px-4 py-2 bg-red-50 text-red-500 hover:bg-red-100 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <FiX className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default App;
