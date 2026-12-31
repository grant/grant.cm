### Setup Continuous Deployment

> TODO: This does not work as of now.

To automatically deploy with GitHub Actions, set up a service account and IAM with this script:

```sh
# Configuration
PROJECT=grantcm

# Create SA
PROJECT_NUMBER=$(gcloud projects list \
  --filter="project_id:$PROJECT" \
  --format='value(project_number)')
SA_ID=grantcm-sa
gcloud iam service-accounts create $SA_ID \
--display-name="deploy-grantcm"

# Add roles to SA
gcloud projects add-iam-policy-binding $PROJECT \
--member="serviceAccount:$SA_ID@$PROJECT.iam.gserviceaccount.com" \
--role="roles/run.admin"
gcloud projects add-iam-policy-binding $PROJECT \
--member="serviceAccount:$SA_ID@$PROJECT.iam.gserviceaccount.com" \
--role="roles/iam.serviceAccountUser"
gcloud projects add-iam-policy-binding $PROJECT \
--member="serviceAccount:$SA_ID@$PROJECT.iam.gserviceaccount.com" \
--role="roles/storage.admin"
gcloud projects add-iam-policy-binding $PROJECT \
--member="serviceAccount:$SA_ID@$PROJECT.iam.gserviceaccount.com" \
--role="roles/artifactregistry.reader"

# Add roles to Cloud Build
## Grant the Cloud Run Admin role to the Cloud Build service account
gcloud projects add-iam-policy-binding $PROJECT \
  --member "serviceAccount:$PROJECT_NUMBER@cloudbuild.gserviceaccount.com" \
  --role="roles/run.admin"
## Grant the IAM Service Account User role to the Cloud Build service account on the Cloud Run runtime service account
gcloud iam service-accounts add-iam-policy-binding \
  $PROJECT_NUMBER-compute@developer.gserviceaccount.com \
  --member="serviceAccount:$PROJECT_NUMBER@cloudbuild.gserviceaccount.com" \
  --role="roles/iam.serviceAccountUser"

# Keyless auth: GitHub OIDC + Workload Identity Federation (no JSON keys)
gcloud iam workload-identity-pools create github-grantcm \
  --project=$PROJECT --location=global --display-name="GitHub grant/grant.cm"
gcloud iam workload-identity-pools providers create-oidc grant-grantcm \
  --project=$PROJECT --location=global --workload-identity-pool=github-grantcm \
  --issuer-uri="https://token.actions.githubusercontent.com" \
  --attribute-mapping="google.subject=assertion.sub,attribute.repository=assertion.repository,attribute.repository_owner=assertion.repository_owner,attribute.ref=assertion.ref,attribute.event_name=assertion.event_name,attribute.workflow_ref=assertion.workflow_ref" \
  --attribute-condition="assertion.repository=='grant/grant.cm' && assertion.repository_owner=='grant' && assertion.repository_id=='22802016' && assertion.repository_owner_id=='744973' && assertion.ref=='refs/heads/main'"
gcloud iam service-accounts add-iam-policy-binding $SA_ID@$PROJECT.iam.gserviceaccount.com \
  --project=$PROJECT --role=roles/iam.workloadIdentityUser \
  --member="principalSet://iam.googleapis.com/projects/$PROJECT_NUMBER/locations/global/workloadIdentityPools/github-grantcm/attribute.repository/grant/grant.cm"
```

`deploy.yaml` sets the provider resource name and service account email as plain
`env` values and authenticates with `google-github-actions/auth`; no repo secret is needed.

Then future pushes to the default branch will cause a deploy.


TEST:

```
gcloud run services add-iam-policy-binding grantcm-staging --member "serviceAccount:$PROJECT_NUMBER@cloudbuild.gserviceaccount.com" --role "roles/run.admin"
gcloud iam service-accounts add-iam-policy-binding "$SA_ID@$PROJECT.iam.gserviceaccount.com" \
  --member "serviceAccount:$PROJECT_NUMBER@cloudbuild.gserviceaccount.com" \
  --role roles/iam.serviceAccountUser
```
