import { useState } from "react";
import API from "../api";

export default function ThreatFeeds() {

    const [message, setMessage] = useState("");

    const loadFeed = async () => {

        try {

            const response = await API.get("/load-feed");

            setMessage(
                response.data.message ||
                "Threat feed loaded successfully."
            );

        } catch (error) {

            console.error(error);

            setMessage(
                "Failed to load threat feed."
            );
        }
    };

    const ingestFeed = async () => {

        try {

            const response = await API.get("/ingest-feed");

            setMessage(
                response.data.message ||
                "Threat feed ingested successfully."
            );

        } catch (error) {

            console.error(error);

            setMessage(
                "Failed to ingest threat feed."
            );
        }
    };

    return (

        <div className="text-white">

            <h1 className="text-3xl mb-6">
                Threat Feeds
            </h1>

            <div className="flex gap-4">

                <button
                    onClick={loadFeed}
                    className="
                        bg-cyan-500
                        px-6
                        py-3
                        rounded-lg
                    "
                >
                    Load Feed
                </button>

                <button
                    onClick={ingestFeed}
                    className="
                        bg-green-600
                        px-6
                        py-3
                        rounded-lg
                    "
                >
                    Ingest Feed
                </button>

            </div>

            {message && (

                <div className="
                    mt-6
                    bg-slate-800
                    p-4
                    rounded-lg
                ">
                    {message}
                </div>

            )}

        </div>
    );
}