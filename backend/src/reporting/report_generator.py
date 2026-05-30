import json


class ReportGenerator:

    def generate_report(
        self,
        indicators,
        correlations
    ):

        report = {

            "total_indicators":
            len(indicators),

            "correlated_indicators":
            len(correlations),

            "high_risk_indicators":
            len([
                item
                for item in correlations
                if item["severity"] == "HIGH"
            ]),

            "correlations":
            correlations

        }

        with open(
            "data/reports/threat_report.json",
            "w"
        ) as file:

            json.dump(
                report,
                file,
                indent=4
            )

        return report