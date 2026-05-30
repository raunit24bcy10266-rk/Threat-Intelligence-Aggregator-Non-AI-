import { useEffect, useState } from "react";
import axios from "axios";

export default function Correlation() {

  const [results, setResults] = useState([]);

  useEffect(() => {

    axios
      .get("http://127.0.0.1:8000/correlate")
      .then((response) => {
        setResults(response.data);
      });

  }, []);

  return (
    <div className="text-white">

      <h1 className="text-3xl mb-6">
        Correlation Engine
      </h1>

      <table className="w-full bg-slate-800 rounded-xl">

        <thead>

          <tr className="text-left">

            <th className="p-4">
              Indicator
            </th>

            <th className="p-4">
              Occurrences
            </th>

            <th className="p-4">
              Severity
            </th>

          </tr>

        </thead>

        <tbody>

          {results.map((item, index) => (

            <tr
              key={index}
              className="border-t border-slate-700"
            >

              <td className="p-4">
                {item.indicator}
              </td>

              <td className="p-4">
                {item.occurrences}
              </td>

              <td className="p-4">

                <span
                  className={
                    item.severity === "HIGH"
                      ? "text-red-400"
                      : item.severity === "MEDIUM"
                      ? "text-yellow-400"
                      : "text-green-400"
                  }
                >
                  {item.severity}
                </span>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}