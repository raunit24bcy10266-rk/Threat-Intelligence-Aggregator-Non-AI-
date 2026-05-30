class BlocklistGenerator:

    def generate_ip_blocklist(
        self,
        indicators
    ):

        with open(
            "data/ip_blocklist.txt",
            "w"
        ) as file:

            for row in indicators:

                if row[2] == "IP":

                    file.write(
                        row[1] + "\n"
                    )

        return "IP blocklist generated"