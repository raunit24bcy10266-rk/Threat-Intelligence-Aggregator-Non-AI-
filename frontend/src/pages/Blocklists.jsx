import { useState } from "react";
import API from "../api";

export default function Blocklists() {

    const [blocklist, setBlocklist] = useState([]);

    const generateBlocklist = async () => {

        try {

            const response = await API.get(
                "/generate-ip-blocklist"
            );

            setBlocklist(response.data);

        } catch (error) {

            console.error(error);

            alert(
                "Failed to generate blocklist."
            );
        }
    };

    return (

        <div className="text-white">

            <h1 className="text-3xl mb-6">
                Blocklist Generator
            </h1>

            <button
                onClick={generateBlocklist}
                className="
                    bg-red-600
                    px-6
                    py-3
                    rounded-lg
                    mb-6
                "
            >
                Generate IP Blocklist
            </button>

            <div className="
                bg-slate-800
                rounded-xl
                p-5
            ">

                <h2 className="text-xl mb-4">
                    Generated Blocklist
                </h2>

                {blocklist.length === 0 ? (

                    <p>
                        No blocklist generated.
                    </p>

                ) : (

                    <ul>

                        {blocklist.map(
                            (ip, index) => (

                                <li
                                    key={index}
                                    className="
                                        py-2
                                        border-b
                                        border-slate-700
                                    "
                                >
                                    {ip}
                                </li>

                            )
                        )}

                    </ul>

                )}

            </div>

        </div>
    );
}