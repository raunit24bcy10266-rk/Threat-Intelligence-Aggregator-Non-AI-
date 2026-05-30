from collections import Counter


class CorrelationEngine:

    def correlate(self, indicators):

        values = []

        for row in indicators:

            values.append(row[1])

        counts = Counter(values)

        results = []

        for indicator, count in counts.items():

            if count >= 5:
                severity = "HIGH"

            elif count >= 3:
                severity = "MEDIUM"

            else:
                severity = "LOW"

            results.append({
                "indicator": indicator,
                "occurrences": count,
                "severity": severity
            })

        return results