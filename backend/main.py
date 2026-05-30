from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from src.collectors.feed_loader import FeedLoader
from src.parsers.ioc_parser import IOCParser
from src.ioc_search.search_engine import IOCSearchEngine
from src.normalization.normalizer import Normalizer
from src.database_manager import DatabaseManager
from src.correlation.correlation_engine import CorrelationEngine
from src.exports.blocklist_generator import BlocklistGenerator
from src.reporting.report_generator import ReportGenerator
from fastapi.responses import FileResponse


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

engine = IOCSearchEngine()
loader = FeedLoader()
parser = IOCParser()
normalizer = Normalizer()
database = DatabaseManager()
correlation_engine = CorrelationEngine()
blocklist_generator = BlocklistGenerator()
report_generator = ReportGenerator()

class SearchRequest(BaseModel):
    indicator: str


@app.get("/")
def home():
    return {
        "message": "Threat Intelligence Aggregator API Running"
    }


@app.post("/search")
def search_ioc(request: SearchRequest):

    indicator_type = engine.detect_type(
        request.indicator
    )

    return {
        "indicator": request.indicator,
        "type": indicator_type,
        "severity": "Medium",
        "sources_found": 3,
        "category": "Threat Intelligence"
    }
@app.get("/load-feed")
def load_feed():

    indicators = loader.load_feed(
        "data/feeds/sample_feed.txt"
    )

    parsed = parser.parse(indicators)

    return parsed
@app.get("/ingest-feed")
def ingest_feed():

    indicators = loader.load_feed(
        "data/feeds/sample_feed.txt"
    )

    parsed = parser.parse(
        indicators
    )

    normalized = normalizer.normalize(
        parsed
    )

    for item in normalized:

        database.insert_indicator(
            item
        )

    return {
        "message":
        "Feed ingested successfully",

        "records":
        len(normalized)
    }
@app.get("/indicators")
def indicators():

    return database.get_all()
@app.get("/correlate")
def correlate():

    indicators = database.get_all()

    results = correlation_engine.correlate(
        indicators
    )

    return results
@app.get("/generate-ip-blocklist")
def generate_ip_blocklist():

    indicators = database.get_all()

    result = (
        blocklist_generator
        .generate_ip_blocklist(
            indicators
        )
    )

    return {
        "message": result
    }
@app.get("/stats")
def stats():

    indicators = database.get_all()

    total = len(indicators)

    ips = 0
    domains = 0
    urls = 0
    hashes = 0

    for row in indicators:

        indicator_type = row[2]

        if indicator_type == "IP":
            ips += 1

        elif indicator_type == "DOMAIN":
            domains += 1

        elif indicator_type == "URL":
            urls += 1

        elif indicator_type in [
            "MD5",
            "SHA256"
        ]:
            hashes += 1

    return {
        "total_indicators": total,
        "ips": ips,
        "domains": domains,
        "urls": urls,
        "hashes": hashes
    }
@app.get("/stats")
def stats():

    indicators = database.get_all()

    correlations = correlation_engine.correlate(
        indicators
    )

    high_severity = len(
        [
            item
            for item in correlations
            if item["severity"] == "HIGH"
        ]
    )

    total = len(indicators)

    ips = 0
    domains = 0
    urls = 0
    hashes = 0

    for row in indicators:

        indicator_type = row[2]

        if indicator_type == "IP":
            ips += 1

        elif indicator_type == "DOMAIN":
            domains += 1

        elif indicator_type == "URL":
            urls += 1

        elif indicator_type in [
            "MD5",
            "SHA256"
        ]:
            hashes += 1

    return {
        "total_indicators": total,
        "ips": ips,
        "domains": domains,
        "urls": urls,
        "hashes": hashes,
        "high_severity": high_severity
    }
@app.get("/generate-report")
def generate_report():

    indicators = database.get_all()

    correlations = (
        correlation_engine
        .correlate(indicators)
    )

    report = (
        report_generator
        .generate_report(
            indicators,
            correlations
        )
    )

    return report
@app.get("/download-report")
def download_report():

    return FileResponse(
        "data/reports/threat_report.json",
        filename="threat_report.json"
    )