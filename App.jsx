
import { useState, useRef } from "react";
import { LuMic } from "react-icons/lu";

export default function Appointments() {
  const [search, setSearch] = useState("");
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);

  const data = [
    {
      token: "B1",
      patient: "Ramesh Nair",
      doctor: "Dr. Rajesh Kumar",
      visit: "Old",
      batch: "B",
      fee: "₹1000",
      payment: "UPI",
    },
    {
      token: "B2",
      patient: "Karan Das",
      doctor: "Dr. Anil Desai",
      visit: "New",
      batch: "B",
      fee: "₹1000",
      payment: "Net Banking",
    },
    {
      token: "C1",
      patient: "Aarti Patel",
      doctor: "Dr. Anil Desai",
      visit: "New",
      batch: "C",
      fee: "₹800",
      payment: "Cash",
    },
  ];

  // 🎤 Voice Function
  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech not supported");
      return;
    }

    // stop previous session
    recognitionRef.current?.stop();

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;

    recognition.lang = "en-IN";
    recognition.interimResults = true;

    setListening(true);
    recognition.start();

    recognition.onresult = (event) => {
      let text = "";
      for (let i = 0; i < event.results.length; i++) {
        text += event.results[i][0].transcript;
      }
      setSearch(text);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.onerror = () => {
      setListening(false);
    };
  };

  // 🔍 Filter
  const filteredData = data.filter(
    (item) =>
      item.patient.toLowerCase().includes(search.toLowerCase()) ||
      item.doctor.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Title */}
      <h1 className="text-2xl font-semibold text-teal-700 mb-4">
        Vanamala Clinic - Appointments
      </h1>

      {/* Search + Mic */}
      <div className="flex items-center gap-3 mb-4">
        <input
          type="text"
          placeholder="Search patient or doctor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 w-72 focus:outline-none focus:ring-2 focus:ring-teal-500"
        />

        {/* 🎤 React Icon Mic */}
        <button
          onClick={startListening}
          className={`w-11 h-11 flex items-center justify-center rounded-full shadow-md transition
          ${
            listening
              ? "bg-red-500 animate-pulse"
              : "bg-teal-600 hover:bg-teal-700"
          }`}
        >
          <LuMic className="text-white text-xl" />
        </button>
      </div>

      {/* Table */}
      <div className="bg-white shadow rounded overflow-hidden">
        <table className="w-full border">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 border">Token</th>
              <th className="p-3 border">Patient</th>
              <th className="p-3 border">Doctor</th>
              <th className="p-3 border">Visit</th>
              <th className="p-3 border">Batch</th>
              <th className="p-3 border">Fee</th>
              <th className="p-3 border">Payment</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((item, index) => (
                <tr key={index} className="text-center hover:bg-gray-50">
                  <td className="p-3 border">{item.token}</td>
                  <td className="p-3 border">{item.patient}</td>
                  <td className="p-3 border">{item.doctor}</td>
                  <td className="p-3 border">{item.visit}</td>
                  <td className="p-3 border">{item.batch}</td>
                  <td className="p-3 border">{item.fee}</td>
                  <td className="p-3 border">{item.payment}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center p-4 text-gray-500">
                  No results found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}