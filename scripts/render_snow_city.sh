#!/usr/bin/env bash
set -euo pipefail

# Script: scripts/render_snow_city.sh
# Purpose: automate all steps to render the 30s snow-over-city video using the
# openmontage project file at openmontage/snow_city_project.yaml.
# Defaults: resolution 1920x1080, 30s, fps 30

PROJECT_FILE="openmontage/snow_city_project.yaml"
ASSETS_DIR="openmontage/assets"
CITY_IMG="${ASSETS_DIR}/city.jpg"
OUTPUT_DIR="outputs"
OUTPUT_MOV="${OUTPUT_DIR}/snow_city_30s.mov"
OUTPUT_MP4="${OUTPUT_DIR}/snow_city_30s.mp4"
FRAMES_DIR="frames"

# URL of a sample city image from Unsplash (free to use)
SAMPLE_CITY_URL="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80&auto=format&fit=crop"

# Ensure directories exist
mkdir -p "${ASSETS_DIR}" "${OUTPUT_DIR}" "${FRAMES_DIR}"

# Download sample city image if not present
if [ ! -f "${CITY_IMG}" ]; then
  echo "Downloading sample city image to ${CITY_IMG}..."
  if command -v curl >/dev/null 2>&1; then
    curl -L -o "${CITY_IMG}" "${SAMPLE_CITY_URL}"
  elif command -v wget >/dev/null 2>&1; then
    wget -O "${CITY_IMG}" "${SAMPLE_CITY_URL}"
  else
    echo "Error: neither curl nor wget is installed. Please install one to download the sample image or place your own at ${CITY_IMG}."
    exit 1
  fi
else
  echo "Found existing ${CITY_IMG}, skipping download."
fi

# Check prerequisites
if ! command -v openmontage >/dev/null 2>&1; then
  echo "Error: openmontage command not found. Please install OpenMontage and ensure 'openmontage' is on your PATH."
  exit 1
fi

if ! command -v ffmpeg >/dev/null 2>&1; then
  echo "Warning: ffmpeg not found. The script will attempt to use openmontage output directly if available, but ffmpeg is required to transcode or package frames to MP4."
fi

# Render with OpenMontage
echo "Starting OpenMontage render using project file: ${PROJECT_FILE}"
openmontage render "${PROJECT_FILE}"

# Post-processing: if renderer produced frames, encode them; otherwise convert MOV->MP4
if [ -f "${OUTPUT_MOV}" ]; then
  echo "Render produced ${OUTPUT_MOV}."
  if command -v ffmpeg >/dev/null 2>&1; then
    echo "Converting MOV to MP4: ${OUTPUT_MP4}"
    ffmpeg -y -i "${OUTPUT_MOV}" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p "${OUTPUT_MP4}"
    echo "MP4 ready: ${OUTPUT_MP4}"
  else
    echo "ffmpeg not available — keeping MOV at ${OUTPUT_MOV}"
  fi
else
  # Look for common frame patterns in FRAMES_DIR
  if compgen -G "${FRAMES_DIR}/frame_*.png" >/dev/null; then
    echo "Found frames in ${FRAMES_DIR}. Encoding to MP4..."
    if command -v ffmpeg >/dev/null 2>&1; then
      ffmpeg -y -framerate 30 -i "${FRAMES_DIR}/frame_%06d.png" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p "${OUTPUT_MP4}"
      echo "MP4 ready: ${OUTPUT_MP4}"
    else
      echo "Error: ffmpeg required to encode frames to MP4. Install ffmpeg or check the render output."
      exit 1
    fi
  else
    # try to find any mov produced in outputs
    if compgen -G "${OUTPUT_DIR}/*.mov" >/dev/null; then
      FIRST_MOV=$(ls ${OUTPUT_DIR}/*.mov | head -n1)
      echo "Found renderer MOV: ${FIRST_MOV}"
      if command -v ffmpeg >/dev/null 2>&1; then
        ffmpeg -y -i "${FIRST_MOV}" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p "${OUTPUT_MP4}"
        echo "MP4 ready: ${OUTPUT_MP4}"
      else
        echo "ffmpeg not available — MOV output left at ${FIRST_MOV}"
      fi
    else
      echo "No render output found in ${OUTPUT_DIR} or ${FRAMES_DIR}. Please inspect openmontage output logs."
      exit 1
    fi
  fi
fi

echo "Render script finished."