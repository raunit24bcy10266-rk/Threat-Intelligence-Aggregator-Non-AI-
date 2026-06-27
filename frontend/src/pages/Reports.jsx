import { useState } from "react";
import API from "../api";

export default function Reports() {

    const [report, setReport] = useState(null);

    const generateReport = async () => {

        try {

            const response = await API.get(
                "/generate-report"
            );

            setReport(response.data);

        } catch (error) {

            console.error(error);

            alert(
                "Failed to generate report."
            );
        }
    };

    const downloadReport = () => {

        window.open(
            `${API.defaults.baseURL}/download-report`,
            "_blank"
        );
    };

    return (

        <div className="text-white">

            <h1 className="text-3xl mb-6">
                Threat Reports
            </h1>

            <div className="flex gap-4 mb-6">

                <button
                    onClick={generateReport}
                    className="
                        bg-cyan-500
                        px-6
                        py-3
                        rounded-lg
                    "
                >
                    Generate Report
                </button>

                <button
                    onClick={downloadReport}
                    className="
                        bg-green-600
                        px-6
                        py-3
                        rounded-lg
                    "
                >
                    Download Report
                </button>

            </div>

            {report && (

                <div className="
                    bg-slate-800
                    p-6
                    rounded-xl
                ">

                    <h2 className="text-xl mb-4">
                        Threat Intelligence Report
                    </h2>

                    <pre className="whitespace-pre-wrap">
                        {JSON.stringify(
                            report,
                            null,
                            2
                        )}
                    </pre>

                </div>

            )}

        </div>
    );
}