class FeedLoader:

    def load_feed(self, filepath):

        indicators = []

        with open(filepath, "r") as file:

            for line in file:

                line = line.strip()

                if line:
                    indicators.append(line)

        return indicators