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
gcloud run deploy "$SERVICE" \
  --project grantcm \
  --region us-central1 \
  --source . \
  --allow-unauthenticated \
  "${BUILD_ENV_ARGS[@]}"
