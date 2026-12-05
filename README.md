# GraphQL DevOps Project

End-to-end GraphQL DevOps assessment submission combining AWS CloudFormation infrastructure, an Apollo GraphQL server (backend/graphql-server), a Lambda event handler (backend/lambdas/notify.js), a frontend status dashboard (frontend/index.html), architecture documentation (docs/architecture.md), and GitHub Actions CI/CD (.github/workflows/ci.yml).

## Key Components
* *Network & Database (infrastructure/network-db.yaml):* VPC, public/private subnets, NAT Gateway, route tables, AppSecurityGroup, DBSecurityGroup, AWS Secrets Manager secret, private RDS PostgreSQL instance (PubliclyAccessible: false), ECR repository, and ECS cluster.
* *Compute & Monitoring (infrastructure/compute-monitoring.yaml):* Private ECS Fargate GraphQL task/service (AssignPublicIp: DISABLED), least-privilege IAM roles, CloudWatch log group, and CloudWatch alarms (ECS CPU and RDS connections).
* *GraphQL API & Lambda (backend/):* Apollo GraphQL server (server.js, package.json, Dockerfile) and Lambda function (lambdas/notify.js).
* *Frontend & CI/CD (frontend/, .github/workflows/ci.yml):* Frontend dashboard and automated GraphQL DevOps CI checks on pushes and pull requests.

## Deployment, Security, Scaling & Rollback
* *Deploy & Test:* Validate CloudFormation templates, deploy network/database stack before compute/monitoring stack, and run backend/graphql-server (npm install && node server.js) to test queries and mutations.
* *Security & Secrets:* Private database subnet isolation, security group port restrictions (5432 from AppSecurityGroup), Secrets Manager credentials, and scoped IAM roles.
* *Scaling, Monitoring & Rollback:* CloudWatch logs/alarms for observability, Fargate/RDS scaling as demand grows, and commit/task-definition/stack rollback on deployment issues.
