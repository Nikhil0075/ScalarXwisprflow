# Sahayak Setu data platform job (Cloud Run Jobs). Build context: the knowledge/ folder.
FROM python:3.13-slim

ENV PYTHONUNBUFFERED=1 PYTHONIOENCODING=utf-8 OMP_THREAD_LIMIT=1 PIP_DISABLE_PIP_VERSION_CHECK=1

# OCR for scanned Hindi/Odia government PDFs (tesserocr builds against the system Tesseract).
RUN apt-get update \
 && apt-get install -y --no-install-recommends tesseract-ocr libtesseract-dev libleptonica-dev pkg-config \
      build-essential poppler-utils ca-certificates \
 && rm -rf /var/lib/apt/lists/*

WORKDIR /app/knowledge
COPY pipeline/requirements.txt pipeline/repair_requirements.txt pipeline/
COPY dataplatform/requirements.txt dataplatform/
RUN pip install --no-cache-dir -r pipeline/repair_requirements.txt -r dataplatform/requirements.txt

COPY . .

# Non-root at run time.
RUN useradd --create-home --uid 10001 platform && chown -R platform /app
USER platform

ENTRYPOINT ["python", "-m", "dataplatform"]
CMD ["run", "--tiers", "P0", "--trigger", "manual"]
