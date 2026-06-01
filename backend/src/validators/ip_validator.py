import ipaddress


class IPValidator:

    @staticmethod
    def validate(ip):

        try:

            ipaddress.ip_address(ip)

            return True

        except ValueError:

            return False