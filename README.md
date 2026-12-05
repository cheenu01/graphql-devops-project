# GraphQL DevOps Project

Full-stack GraphQL DevOps setup containing:
- *Infrastructure (infrastructure/network-db.yaml)*: VPC, public/private subnets, NAT Gateway, Security Groups, Secrets Manager, RDS PostgreSQL, ECR, and ECS Cluster.
- *GraphQL API (backend/graphql-server)*: Apollo GraphQL server (server.js), package.json, and Dockerfile.
- *Lambda Function (backend/lambdas/notify.js)*: Deployment notification handler.
- *CI Workflow (.github/workflows/ci.yml)*: Automated structure & build verification.
