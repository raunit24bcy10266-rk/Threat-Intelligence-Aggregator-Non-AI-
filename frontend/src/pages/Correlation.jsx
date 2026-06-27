import { useEffect, useState } from "react";
import API from "../api";

export default function Correlation() {

    const [data, setData] = useState([]);

    useEffect(() => {

        API.get("/correlate")
            .then((response) => {
                setData(response.data);
            })
            .catch((error) => {
                console.error(error);
            });

    }, []);

    return (
        <div className="text-white">

            <h1 className="text-3xl mb-6">
                Correlation Engine
            </h1>

            <div className="bg-slate-800 rounded-xl overflow-hidden">

                <table className="w-full">

                    <thead className="bg-slate-700">
                        <tr>
                            <th className="p-4 text-left">
                                Indicator
                            </th>

                            <th className="p-4 text-left">
                                Occurrences
                            </th>

                            <th className="p-4 text-left">
                                Severity
                            </th>
                        </tr>
                    </thead>

                    <tbody>

                        {data.map((item, index) => (

                            <tr
                                key={index}
                                className="border-b border-slate-700"
                            >

                                <td className="p-4">
                                    {item.indicator}
                                </td>

                                <td className="p-4">
                                    {item.count}
                                </td>

                                <td className="p-4">

                                    {item.severity === "HIGH" && (
                                        <span className="text-red-500">
                                            HIGH
                                        </span>
                                    )}

                                    {item.severity === "MEDIUM" && (
                                        <span className="text-yellow-500">
                                            MEDIUM
                                        </span>
                                    )}

                                    {item.severity === "LOW" && (
                                        <span className="text-green-500">
                                            LOW
                                        </span>
                                    )}

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}