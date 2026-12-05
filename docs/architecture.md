# Architecture Overview — Serverless & Containerized GraphQL on AWS

```text
+-------------------+
|  Frontend (React) |
|  Status Dashboard |
+---------+---------+
          |
          | HTTPS / GraphQL Queries & Mutations
          v
+-------------------------------------------------------+
|                        AWS VPC                        |
|                                                       |
|  +------------------------+   +--------------------+  |
|  |   Public Subnets (2x)  |   | Private Subnets(2x)|  |
|  |  - NAT Gateway + EIP   |-->| - ECS Fargate      |  |
|  |  - Internet Gateway    |   |   (GraphQL Server) |  |
|  +------------------------+   | - AWS Lambda       |  |
|                               |   (notify.js)      |  |
|                               | - RDS PostgreSQL   |  |
|                               |   (Private, 5432)  |  |
|                               +---------+----------+  |
+-----------------------------------------|-------------+
                                          |
          +-------------------------------+-------------------------------+
          |                               |                               |
          v                               v                               v
+-------------------+           +-------------------+           +-------------------+
| AWS Secrets Mngr  |           |  AWS CloudWatch   |           |   GitHub Actions  |
| (DB Credentials)  |           | (Logs & Alarms)   |           | (CI/CD & Rollback)|
+-------------------+           +-------------------+           +-------------------+
