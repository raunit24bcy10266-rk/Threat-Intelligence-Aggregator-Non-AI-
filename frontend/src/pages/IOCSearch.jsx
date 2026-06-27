import { useState } from "react";
import API from "../api";

export default function IOCSearch() {

  const [indicator, setIndicator] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const searchIOC = async () => {

    if (!indicator) return;

    setLoading(true);

    try {

      const response = await API.post(
        "/search",
        {
          indicator: indicator
        }
      );

      setResult(response.data);

    } catch (error) {

      console.error(error);

      alert(
        "Unable to fetch threat intelligence."
      );

    } finally {

      setLoading(false);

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
          placeholder="Enter IP, Domain, URL or Hash"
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

      {loading && (
        <p>
          Searching...
        </p>
      )}

      {result && (

        <div className="bg-slate-800 p-5 rounded-xl w-96">

          <h2 className="text-xl mb-4">
            Search Result
          </h2>

          <p>
            <strong>
              Indicator:
            </strong>{" "}
            {result.indicator}
          </p>

          <p>
            <strong>
              Type:
            </strong>{" "}
            {result.type}
          </p>

          <p>
            <strong>
              Severity:
            </strong>{" "}
            {result.severity}
          </p>

          <p>
            <strong>
              Sources:
            </strong>{" "}
            {result.sources_found}
          </p>

          <p>
            <strong>
              Category:
            </strong>{" "}
            {result.category}
          </p>

        </div>

      )}

    </div>
  );
}