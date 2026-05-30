import { useState } from "react";
import axios from "axios";

export default function IOCSearch() {

  const [indicator, setIndicator] = useState("");

  const [result, setResult] = useState(null);

  const searchIOC = async () => {

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/search",
        {
          indicator: indicator
        }
      );

      setResult(response.data);

    } catch (error) {

      console.error(error);

    }
  };

  return (
    <div className="text-white">

      <h1 className="text-3xl mb-6">
        IOC Search
      </h1>

      <div className="flex gap-3 mb-6">

        <input
          type="text"
          placeholder="Enter IOC..."
          className="bg-slate-800 p-3 rounded w-96"
          value={indicator}
          onChange={(e) =>
            setIndicator(e.target.value)
          }
        />

        <button
          onClick={searchIOC}
          className="bg-cyan-500 px-6 rounded"
        >
          Search
        </button>

      </div>

      {result && (

        <div className="bg-slate-800 p-5 rounded-xl w-96">

          <h2 className="text-xl mb-4">
            Search Result
          </h2>

          <p>
            <strong>Indicator:</strong>
            {" "}
            {result.indicator}
          </p>

          <p>
            <strong>Type:</strong>
            {" "}
            {result.type}
          </p>

          <p>
            <strong>Severity:</strong>
            {" "}
            {result.severity}
          </p>

          <p>
            <strong>Sources:</strong>
            {" "}
            {result.sources_found}
          </p>

          <p>
            <strong>Category:</strong>
            {" "}
            {result.category}
          </p>

        </div>

      )}

    </div>
  );
}