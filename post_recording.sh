#!/bin/bash
FILEPATH="$1"
ORIGNAME="$(basename "$FILEPATH")"
COURSE="$2"
TITLE="$3"

BACKEND_URL="https://your-backend.example.com/api/recording/complete"
AUTH="Bearer YOUR_SECRET_KEY"

curl -X POST "$BACKEND_URL" \
  -H "Authorization: $AUTH" \
  -F "file=@${FILEPATH}" \
  -F "course=${COURSE}" \
  -F "title=${TITLE}"
