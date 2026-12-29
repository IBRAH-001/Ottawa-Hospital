# Ottawa hospital demo

A responsive, browser-only hospital management prototype with patient registration and profiles, appointment scheduling with walk-in/online booking, doctor availability, queue tokens and simulated reminders, a care-team directory, emergency and laboratory queues, admissions/discharges and bed occupancy, nursing workflows, and an audit log. Appointment schedules include day/week/month views, doctor and department filters, 15- or 30-minute slots, status colors, rescheduling, holiday closures, and interval-based double-booking checks. Use **Expand calendar** to enlarge an appointment or module calendar for presenting or screen sharing; press Escape or choose **Close expanded calendar** to return. The **More modules** workspace adds fictional demo workflows for medical records and consent, OPD consultations, nursing observations, critical care, operation theatre scheduling, radiology, pharmacy, blood bank, billing, insurance claims, reports, staff and payroll, inventory, equipment, facilities, biomedical waste, patient portal items, feedback, and role-permission examples. Theatre schedules include room/surgeon conflict checks and turnaround buffers; staff rosters include dated shifts, leave, attendance, and on-call entries. Patient schedules combine appointments, OPD follow-ups, and scheduled lab and imaging items, with reminder preferences shown as simulations only.

The top-bar theme toggle switches between light mode and a dark navy theme with blue neon accents. The theme preference is saved locally in the browser.

## Run it

Open `index.html` in a modern browser. No package installation or build step is required.

## Run the frontend container locally

This repository currently contains only a static frontend; there are no backend services or APIs to containerize. Build and run the frontend image from this directory:

```sh
docker build -t clarity-health-frontend .
docker run --rm -p 8080:8080 clarity-health-frontend
```

Open `http://localhost:8080`. The container serves the static files with the unprivileged NGINX image on port `8080` and includes an HTTP health check. No AWS resources are created by these commands.

## Deploy to AWS with Terraform

The Terraform files in this directory use reusable modules in [`terraform/modules/`](./terraform/modules/) to create an ECR repository, a VPC with two public subnets, and an ECS Fargate service behind a public Application Load Balancer. Fargate tasks accept traffic only from the load balancer. This demo setup uses HTTP and public subnets; it does not create a NAT gateway or HTTPS listener.

Prerequisites: Terraform 1.5+, AWS CLI, and AWS credentials with permission to manage ECR, VPC, ECS, IAM, CloudWatch Logs, and load balancers in the selected region.

### Build and deploy from GitHub (no local Docker required)

The workflow in [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) builds the image on a GitHub-hosted runner, pushes `latest` and the commit SHA tags to ECR, and forces ECS to deploy the new image when code is pushed to `main`. It also supports a manual run from the GitHub Actions tab. Pushing to `dev` for review does not automatically deploy; deployment runs after changes reach `main`.

1. Push this project to a GitHub repository.
2. In AWS IAM, create an OpenID Connect identity provider for `https://token.actions.githubusercontent.com` (audience `sts.amazonaws.com`) if the account does not already have one.
3. Create an IAM role trusted for your GitHub repository only. Its trust policy should use `sts:AssumeRoleWithWebIdentity`, audience `sts.amazonaws.com`, and a subject restricted to `repo:OWNER/REPOSITORY:ref:refs/heads/main` (replace `OWNER/REPOSITORY` with your GitHub owner and repository). Do not use AWS root access keys.
4. Attach a permissions policy to that role allowing `ecr:GetAuthorizationToken` on `*`; `ecr:BatchCheckLayerAvailability`, `ecr:BatchGetImage`, `ecr:CompleteLayerUpload`, `ecr:InitiateLayerUpload`, `ecr:PutImage`, and `ecr:UploadLayerPart` on `arn:aws:ecr:us-east-1:YOUR_AWS_ACCOUNT_ID:repository/clarity-health-demo`; and `ecs:UpdateService` on `arn:aws:ecs:us-east-1:YOUR_AWS_ACCOUNT_ID:service/clarity-health-demo-cluster/clarity-health-demo-service`. Replace `YOUR_AWS_ACCOUNT_ID` with the 12-digit account ID that will run this stack.
5. In the GitHub repository, add an Actions repository secret named `AWS_DEPLOY_ROLE_ARN` with the ARN of that IAM role.
6. Create the ECR repository with the Terraform command below. In the Actions tab, run **Build and deploy to ECS** on the `main` branch with **Update ECS after publishing** turned off. This first run publishes the image without trying to update a service that does not exist yet.
7. Run the full Terraform apply below to create the network and ECS service using that image.
8. Run the workflow manually again with **Update ECS after publishing** on, or push a later change to `main`. Then check the workflow run and open the load balancer URL.

The workflow uses GitHub OIDC short-lived credentials; it does not require storing AWS access keys or installing Docker locally. Update the workflow and IAM policy together if you change the AWS region or Terraform resource names.

Create the image repository first. Run Terraform from the repository root with AWS credentials that can manage the stack:

```sh
terraform init
terraform apply -target=module.container_registry -var="aws_region=us-east-1"
```

The first GitHub Actions run publishes the image. If you prefer to publish it locally instead, use:

```sh
AWS_REGION=us-east-1
ECR_URL=$(terraform output -raw ecr_repository_url)
AWS_ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
aws ecr get-login-password --region "$AWS_REGION" \
  | docker login --username AWS --password-stdin \
    "$AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com"
docker build -t "$ECR_URL:latest" .
docker push "$ECR_URL:latest"
```

Create the network and ECS service, then print the application URL:

```sh
terraform apply -var="aws_region=$AWS_REGION"
terraform output -raw application_url
```

Use `terraform destroy -var="aws_region=$AWS_REGION"` to remove the infrastructure when finished. Terraform state contains infrastructure metadata; configure a protected remote backend before using this configuration collaboratively or for production. This browser-only prototype is for fictional demo data only and must not be used to process real patient information. Add HTTPS and review network, access, logging, and compliance requirements before any production use.

## Important limitations

- Use fictional data only. Patient and workflow data exist only in JavaScript memory and reset when the page is refreshed. Reminder delivery, claims, billing, payments, portal access, and permissions are simulated and do not connect to external services.
- This prototype has no server, database, authentication, authorization, encryption, backup, or production audit controls. It is not suitable for real patient information and does not claim HIPAA or other regulatory compliance.
- The page makes no third-party font or application-data requests; it uses system fonts and local browser state.
- Sample patients, appointments, and staff are fictional demo data.
- The emergency department uses fictional names and concerns. Its priority labels are illustrative only, not a clinical triage scale; the queue and room board must never guide live care.
- The laboratory queue contains fictional demo orders, sample-label references, result notes, and status tracking only. It does not collect or process samples, interpret results, or support clinical decisions.
- Admissions and discharges use fictional entries and demo beds only. An ED demo arrival can be admitted, and a demo discharge releases its bed; none of these actions represent real patient movement.
- Nursing tasks and handovers are fictional, session-only operational examples. They are not clinical documentation, care plans, or instructions and must not guide real patient care.
- The added clinical, diagnostic, pharmacy, blood bank, and nursing modules are illustrative workflows only. They do not provide clinical decision support, issue prescriptions, interpret results, or manage real supplies.
- Role and permission records are examples only. The prototype does not authenticate users or enforce access controls.

A production clinical system requires a properly secured backend and database, identity and role controls, encrypted transport and storage, validated audit and retention policies, operational monitoring, and a compliance assessment for the applicable jurisdiction before handling protected health information.
