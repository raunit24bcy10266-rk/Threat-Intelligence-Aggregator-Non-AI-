from src.ioc_search.search_engine import IOCSearchEngine


class IOCParser:

    def __init__(self):
        self.engine = IOCSearchEngine()

    def parse(self, indicators):

        results = []

        for indicator in indicators:

            results.append(
                {
                    "indicator": indicator,
                    "type": self.engine.detect_type(
                        indicator
                    ),
                }
            )

        return results