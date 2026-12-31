#!/bin/bash
set -e

# Config
gcloud config set account granttimmerman@gmail.com

SERVICE=""
BUILD_ENV_ARGS=()
if [[ "${RUN_ENV}" == "PROD" ]]; then
  # Disable update check to avoid prompt
  gcloud config set component_manager/disable_update_check true
  SERVICE="grantcm"
  BUILD_ENV_ARGS=(--set-build-env-vars "NEXT_PUBLIC_GA_ID=G-VXQLBC7NN1")
else
  # Default to staging
  SERVICE="grantcm-staging"
fi
echo "Deploying to project: ${SERVICE}"

# Deploy to Cloud Run. The app is built by Google Cloud's Node.js buildpacks
# during the deploy (they run the "build" script automatically), so there is
# no need to build locally first.
#
# Memory is set explicitly: Next.js image optimization (sharp, AVIF + WebP)
# grows well past 256 MiB when a client fetches many /_next/image variants at
# once, and the optimizer keeps much of that memory afterwards. Local runs of
# the production server peaked around 440 MiB for one burst of the 12 project
# card images and settled around 560 MiB after several widths were requested,
# so 512 MiB leaves no safe margin. CPU, concurrency, and scaling stay at the
# service's current settings.
gcloud run deploy "$SERVICE" \
  --project grantcm \
  --region us-central1 \
  --source . \
  --allow-unauthenticated \
  --memory 1Gi \
  "${BUILD_ENV_ARGS[@]}"
