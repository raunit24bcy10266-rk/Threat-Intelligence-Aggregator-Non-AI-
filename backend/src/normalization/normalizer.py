class Normalizer:

    def normalize(self, parsed_data):

        normalized = []

        for item in parsed_data:

            normalized.append({
                "indicator": item["indicator"],
                "type": item["type"],
                "source": "sample_feed",
                "severity": "LOW",
                "category": "Unclassified"
            })

        return normalized