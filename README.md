# DevOps Task 1 – Node.js CI/CD with GitHub Actions

## Objective
Automatically test a sample Node.js application, build a Docker image, and push that image to Docker Hub using GitHub Actions.

## Tools
- GitHub and GitHub Actions
- Node.js 22
- Docker
- Docker Hub

## Project structure

```text
nodejs-demo-app/
├── .github/
│   └── workflows/
│       └── main.yml
├── test/
│   └── app.test.js
├── .dockerignore
├── Dockerfile
├── app.js
├── package.json
└── README.md
```

## CI/CD workflow

1. A developer pushes code to the `main` branch.
2. GitHub Actions starts the workflow.
3. The `test` job checks out the code, sets up Node.js, and runs `npm test`.
4. Only if tests pass, the `build-and-push` job runs.
5. Docker Buildx builds the image.
6. GitHub Actions logs in to Docker Hub using repository secrets.
7. The image is pushed as `DOCKERHUB_USERNAME/nodejs-demo-app:latest`.

**Pipeline:** Push to main → Run tests → Build Docker image → Push image to Docker Hub.

## Run locally

Requirements: Node.js 20 or later.

```bash
npm test
npm start
```

Open `http://localhost:3000` in a browser. The health endpoint is `http://localhost:3000/health`.

## Build and run with Docker locally

```bash
docker build -t nodejs-demo-app .
docker run --rm -p 3000:3000 nodejs-demo-app
```

Open `http://localhost:3000`.

## GitHub setup and submission

1. Create a new **public** GitHub repository named `nodejs-demo-app`.
2. Upload all files and folders in this project to the repository. Keep the `.github/workflows/main.yml` path exactly as shown.
3. Create a Docker Hub account and create a repository named `nodejs-demo-app`.
4. In Docker Hub, create an access token. Copy it somewhere safe; do not put it in source code.
5. In GitHub, open **Settings → Secrets and variables → Actions → New repository secret**.
6. Add these two secrets:
   - `DOCKERHUB_USERNAME` – your Docker Hub username.
   - `DOCKERHUB_TOKEN` – the Docker Hub access token.
7. Commit or push the files to the `main` branch.
8. Open the repository's **Actions** tab and check that both jobs succeed.
9. Check Docker Hub for the `nodejs-demo-app:latest` image.
10. Copy your GitHub repository URL into the internship submission form.

## Important note
This task's provided deployment target is Docker Hub: the workflow publishes a Docker image there. It does not automatically launch the application on a cloud server. Running the image on a hosting server would be a separate deployment step.

## Interview questions and answers

### 1. What is CI/CD?
CI means Continuous Integration: developers frequently merge code, and automated checks such as tests run on each change. CD means Continuous Delivery or Continuous Deployment: validated code or build artifacts are prepared for release, or released automatically.

### 2. How do GitHub Actions work?
GitHub Actions runs automated workflows defined in YAML files inside `.github/workflows/`. Events such as pushing code trigger jobs, and jobs execute steps on runners.

### 3. What are runners?
Runners are the machines or virtual environments that execute GitHub Actions jobs. They can be GitHub-hosted or self-hosted.

### 4. What is the difference between jobs and steps?
A job is a group of steps executed on a runner. Steps are individual tasks such as checking out code, setting up Node.js, running tests, or building an image. Jobs can depend on other jobs.

### 5. How do you secure secrets in GitHub Actions?
Store credentials in GitHub Actions Secrets, access them through the `secrets` context, use least-privilege permissions, and never hard-code or print tokens. Rotate tokens if they are exposed.

### 6. How do you handle deployment errors?
Read the failed step's logs, identify the cause, verify secrets and configuration, reproduce the issue where possible, fix it, and rerun the workflow. Keep tests before publishing so broken code is not pushed as a release image.

### 7. Explain the Docker build-push workflow.
The workflow checks out the source, prepares Docker Buildx, authenticates to Docker Hub, builds an image from the Dockerfile, and pushes the tagged image to the registry.

### 8. How can you test a CI/CD pipeline locally?
Run the application's tests locally with `npm test`, build and run the Docker image locally, and verify the app endpoints. GitHub Actions itself runs in GitHub; a local workflow runner can also be used to approximate workflow execution, but it may not perfectly match GitHub-hosted runners.
