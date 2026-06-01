import re
from src.validators.ip_validator import IPValidator

class IOCSearchEngine:

    def detect_type(self, indicator):

        ip_pattern = r"^(?:\d{1,3}\.){3}\d{1,3}$"

        url_pattern = (
            r"^(https?:\/\/)?"
            r"([\w\-]+\.)+[\w\-]+"
            r"(\/.*)?$"
        )

        md5_pattern = r"^[a-fA-F0-9]{32}$"

        sha256_pattern = r"^[a-fA-F0-9]{64}$"

        domain_pattern = (
            r"^(?!http)"
            r"([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$"
        )

        if re.match(ip_pattern, indicator):
            return "IP"

        if re.match(sha256_pattern, indicator):
            return "SHA256"

        if re.match(md5_pattern, indicator):
            return "MD5"

        if re.match(domain_pattern, indicator):
            return "DOMAIN"

        if re.match(url_pattern, indicator):
            return "URL"

        return "UNKNOWN"