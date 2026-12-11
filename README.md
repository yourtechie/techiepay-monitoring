
# Automated AWS Infrastructure & Centralized Monitoring

![AWS](https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazonwebservices&logoColor=white)
![Terraform](https://img.shields.io/badge/Terraform-7B42BC?style=for-the-badge&logo=terraform&logoColor=white)
![Ansible](https://img.shields.io/badge/Ansible-EE0000?style=for-the-badge&logo=ansible&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Prometheus](https://img.shields.io/badge/Prometheus-E6522C?style=for-the-badge&logo=prometheus&logoColor=white)
![Grafana](https://img.shields.io/badge/Grafana-F46800?style=for-the-badge&logo=grafana&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

## Project Overview

This project demonstrates the design and implementation of an automated cloud infrastructure and centralized monitoring solution on AWS.

The infrastructure hosts TechiePay, a simulated fintech payment API built with Node.js and Express.js.

Terraform provisions the cloud infrastructure, Ansible automates server configuration and application deployment, while Docker Compose manages the centralized monitoring stack.

Prometheus, Grafana and Alertmanager provide application monitoring, infrastructure visibility and automated alert evaluation.

The project follows production-inspired DevOps and Site Reliability Engineering (SRE) practices in a learning environment.

## Business Scenario

A growing fintech startup requires a reliable monitoring solution for its payment processing backend.

The engineering team needs visibility into:

- Application availability
- Payment request volume
- Failed payment requests
- Application response time
- Server CPU and memory utilization
- Disk utilization
- Infrastructure availability

The team also needs a reproducible deployment process that eliminates repetitive manual server configuration.

This project addresses these requirements through infrastructure automation, configuration management and centralized observability.

## Project Objectives

- Provision AWS infrastructure using Infrastructure as Code.
- Automate server configuration using Ansible.
- Deploy a Node.js backend application.
- Configure Nginx as a reverse proxy.
- Manage application processes using systemd.
- Expose application and infrastructure metrics.
- Deploy a containerized monitoring stack.
- Build infrastructure and application dashboards.
- Configure automated alert rules.
- Simulate and investigate infrastructure incidents.
- Demonstrate reproducible infrastructure deployment.

## Architecture

![Project Architecture](screenshots/architecture.png)

The architecture consists of two AWS EC2 instances within the same VPC.

### Application Server

- Ubuntu 24.04
- Node.js and Express.js
- TechiePay Payment API
- Nginx reverse proxy
- systemd service management
- Prometheus Node Exporter
- Prom-client application instrumentation

### Monitoring Server

- Ubuntu 24.04
- Docker Engine
- Docker Compose
- Prometheus
- Grafana
- Alertmanager

### Architecture Diagram

```mermaid
flowchart TD
    DEV[DevOps Engineer]
    TF[Terraform]
    AN[Ansible]
    AWS[AWS VPC]

    DEV --> TF
    DEV --> AN
    TF -->|Provisions| AWS

    subgraph AWSInfrastructure[AWS Infrastructure]
        subgraph APP[Application EC2]
            NG[Nginx]
            API[TechiePay API]
            NE[Node Exporter]
            NG --> API
        end

        subgraph MON[Monitoring EC2]
            subgraph DC[Docker Compose]
                PROM[Prometheus]
                GRAF[Grafana]
                ALERT[Alertmanager]
            end
        end
    end

    AWS --> APP
    AWS --> MON

    AN -->|Configures| APP
    AN -->|Configures| MON

    PROM -->|Scrapes port 3000| API
    PROM -->|Scrapes port 9100| NE
    GRAF -->|Queries metrics| PROM
    PROM -->|Firing alerts| ALERT

    USER[Application Users] -->|HTTP port 80| NG
```

## Technology Stack

| Technology | Responsibility |
|---|---|
| AWS EC2 | Cloud compute infrastructure |
| AWS VPC | Network isolation |
| Terraform | Infrastructure provisioning |
| Ansible | Configuration management |
| Node.js | Backend application runtime |
| Express.js | REST API framework |
| Nginx | Reverse proxy |
| systemd | Application service management |
| Docker | Container runtime |
| Docker Compose | Monitoring stack orchestration |
| Node Exporter | Infrastructure metrics |
| Prom-client | Application instrumentation |
| Prometheus | Metrics collection and storage |
| Grafana | Visualization and dashboards |
| Alertmanager | Alert grouping and routing |
| Apache Benchmark | Application load testing |
| Stress-ng | Infrastructure stress testing |

## Implementation Phases

### Phase 1: Infrastructure Provisioning

Terraform provisions:

- Virtual Private Cloud
- Public subnet
- Internet gateway
- Route table
- Security groups
- SSH key pair
- Application EC2 instance
- Monitoring EC2 instance

Terraform outputs are used to dynamically generate the Ansible inventory.

### Phase 2: Configuration Management

Ansible automates:

- Operating system package installation
- Node.js installation
- Application deployment
- Application dependency installation
- Nginx configuration
- systemd service configuration
- Node Exporter installation
- Application health verification

This eliminates repetitive manual configuration and enables consistent server deployments.

### Phase 3: Application Instrumentation

TechiePay exposes application metrics using the prom-client library.

The backend simulates successful and failed payment requests, including artificial response delays.

| Endpoint | Purpose |
|---|---|
| `/` | Application information |
| `/health` | Application health check |
| `/api/payment` | Simulated payment processing |
| `/metrics` | Prometheus application metrics |

TechiePay is a simulated backend application and does not process real financial transactions.

### Phase 4: Monitoring Stack Deployment

Ansible installs Docker and Docker Compose on the monitoring server.

Docker Compose deploys:

- Prometheus
- Grafana
- Alertmanager

Named Docker volumes provide persistent storage across container restarts.

Containers are configured with restart policies to improve service availability.

### Phase 5: Metrics Collection

Prometheus collects metrics every 15 seconds from:

- TechiePay application
- Node Exporter
- Prometheus itself

Application and infrastructure metrics are collected over the private AWS network.

Grafana queries Prometheus to visualize the collected data.

## Monitoring Dashboards

### Infrastructure Monitoring

The Node Exporter dashboard provides visibility into:

- CPU utilization
- Memory utilization
- Disk utilization
- Network traffic
- System load
- Server uptime

![Infrastructure Dashboard](screenshots/infrastructure-dashboard.png)

### Application Monitoring

A custom Grafana dashboard monitors:

- Application scrape availability
- Requests per second
- Total payment requests
- HTTP 5xx error rate
- P95 response latency
- Application memory consumption

![Application Dashboard](screenshots/application-dashboard.png)

## PromQL Queries

### Application Availability

```promql
up{job="payment_api"}
```

### Payment Requests Per Second

```promql
sum(rate(http_requests_total{route="/api/payment"}[1m]))
```

### CPU Utilization

```promql
100 * (1 - avg by(instance) (
  rate(node_cpu_seconds_total{mode="idle"}[1m])
))
```

### Memory Utilization

```promql
100 * (
  1 - node_memory_MemAvailable_bytes /
  node_memory_MemTotal_bytes
)
```

### Payment Error Rate

```promql
100 *
(
  sum(rate(http_requests_total{
    route="/api/payment",
    status_code=~"5.."
  }[1m])) or vector(0)
)
/
sum(rate(http_requests_total{
  route="/api/payment"
}[1m]))
```

The error rate is undefined when there is no payment traffic.

### P95 Response Latency

```promql
histogram_quantile(
  0.95,
  sum by(le)(
    rate(http_request_duration_seconds_bucket{
      route="/api/payment"
    }[5m])
  )
)
```

## Alerting Strategy

Prometheus evaluates alert rules and forwards firing alerts to Alertmanager.

| Alert | Condition | Severity |
|---|---|---|
| ApplicationDown | Application scrape fails for 30 seconds | Critical |
| InfrastructureMetricsUnavailable | Node Exporter scrape fails for 30 seconds | Critical |
| HighCPUUsage | CPU exceeds 80% for 1 minute | Warning |
| HighMemoryUsage | Memory exceeds 85% for 1 minute | Warning |
| HighPaymentErrorRate | Error rate exceeds 5% with traffic above 1 request/s for 1 minute | Critical |

![Alertmanager](screenshots/alertmanager.png)

The current implementation demonstrates alert management through the Alertmanager interface. External notification integrations are future enhancements.

## Incident Simulation and Testing

### Scenario 1: Application Load Testing

Generate payment requests using Apache Benchmark:

```bash
ab -l -t 180 -n 100000 -c 5 \
http://127.0.0.1/api/payment
```

Expected observations:

- Increased request rate
- Increased total payment requests
- Simulated payment failures
- Response latency measurements

### Scenario 2: High CPU Utilization

```bash
stress-ng --cpu 2 --cpu-load 95 --timeout 180s
```

Expected observations:

- Increased CPU utilization
- HighCPUUsage alert if the threshold is sustained
- CPU recovery after the test completes

![CPU Stress Test](screenshots/cpu-stress-test.png)

### Scenario 3: Application Failure

```bash
sudo systemctl stop payment-api
```

Expected observations:

- Application scrape target becomes unavailable
- Node Exporter remains available
- ApplicationDown alert fires

Restore the application:

```bash
sudo systemctl start payment-api
```

### Scenario 4: Infrastructure Failure

Stop the application EC2 instance through the AWS console.

Expected observations:

- Application metrics become unavailable
- Infrastructure metrics become unavailable
- Monitoring server remains operational
- Corresponding alerts fire

Restart the application instance after testing and refresh the Ansible inventory if its public IP changes.

## Deployment Guide

### Prerequisites

- AWS account
- AWS CLI configured with authorized credentials
- Terraform
- Ansible
- Python 3
- Git
- Ubuntu or WSL
- SSH key pair

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/aws-automated-monitoring-stack.git

cd aws-automated-monitoring-stack
```

### 2. Generate an SSH Key

```bash
ssh-keygen -t ed25519 -f ~/.ssh/techiepay-key
```

### 3. Configure AWS Authentication

```bash
aws configure
aws sts get-caller-identity
```

Use authorized IAM credentials or temporary credentials. Never commit AWS credentials to GitHub.

### 4. Provision Infrastructure

```bash
cd terraform

cp terraform.tfvars.example terraform.tfvars
```

Update the variables with your current public IP address and preferred AWS region.

```bash
terraform init
terraform fmt
terraform validate
terraform plan
terraform apply
```

### 5. Generate Ansible Inventory

```bash
terraform output -raw ansible_inventory \
> ../ansible/inventory.ini
```

### 6. Install Ansible Dependencies

Activate your Ansible Python virtual environment, then run:

```bash
ansible-galaxy collection install community.general
ansible-galaxy collection install community.docker
```

### 7. Verify Server Connectivity

```bash
cd ../ansible
```

Establish SSH connections to both EC2 instances and verify their host key fingerprints.

```bash
ansible all -m ping
```

### 8. Deploy the Application

```bash
ansible-playbook application.yml
```

### 9. Deploy the Monitoring Stack

```bash
ansible-playbook monitoring.yml
```

Alternatively, deploy both configurations using:

```bash
ansible-playbook site.yml
```

### 10. Verify Prometheus Targets

![Prometheus Targets](screenshots/prometheus-targets.png)

Confirm that the following targets are UP:

- payment_api
- application_server
- prometheus

## Accessing the Services

The application is accessible through the application server's public IP address.

Monitoring services are bound to localhost on the monitoring server and accessed securely through SSH port forwarding.

```bash
ssh -i ~/.ssh/techiepay-key -N \
-L 3000:127.0.0.1:3000 \
-L 9090:127.0.0.1:9090 \
-L 9093:127.0.0.1:9093 \
ubuntu@MONITORING_PUBLIC_IP
```

Replace MONITORING_PUBLIC_IP with the actual public IP address.

| Service | URL |
|---|---|
| TechiePay | http://APPLICATION_PUBLIC_IP |
| Grafana | http://localhost:3000 |
| Prometheus | http://localhost:9090 |
| Alertmanager | http://localhost:9093 |

Change Grafana's default administrator password immediately after logging in.

## Security Considerations

- SSH access restricted to an authorized public IP.
- Monitoring traffic restricted using security groups.
- Application metrics collected over private IP addresses.
- Monitoring interfaces accessed through SSH tunnels.
- AWS credentials and SSH private keys excluded from Git.
- Terraform state and sensitive variable files excluded from Git.
- Application metrics endpoint blocked through the public Nginx proxy.
- EC2 root volumes encrypted.
- IMDSv2 required.

## Key DevOps and SRE Concepts Demonstrated

- Infrastructure as Code
- Configuration as Code
- Configuration management
- Infrastructure reproducibility
- Application instrumentation
- Centralized monitoring
- Container orchestration with Docker Compose
- Service lifecycle management
- Metrics-based troubleshooting
- Alert evaluation and management
- Incident simulation
- Infrastructure and application observability

The monitoring dashboards address the four golden signals of SRE:

- Latency
- Traffic
- Errors
- Saturation

## Future Improvements

- Integrate Slack or email alert notifications.
- Implement HTTPS for the public application.
- Deploy application servers in private subnets.
- Introduce centralized logging with Grafana Loki.
- Implement distributed tracing with OpenTelemetry.
- Automate deployments through GitHub Actions.
- Configure remote Terraform state.
- Provision Grafana dashboards automatically.
- Implement high availability and autoscaling.
- Introduce secrets management.

## Cleanup

To avoid unnecessary AWS charges, destroy the infrastructure after completing the project.

```bash
cd terraform
terraform destroy
```

Export any required dashboards and monitoring data before destroying the infrastructure.

## Project Limitations

This is a production-inspired educational project, not a fully production-ready fintech platform.

The application simulates payments without processing real money.

The current architecture uses a single application server and a single monitoring server, without high availability or external alert notifications.

## Author

**Mary Ajayi — Your Techie Teacher**

Cloud & DevOps Engineer | Technical Trainer

Founder, Your Techie Hub

Passionate about simplifying technology and helping aspiring engineers build practical, real-world cloud and DevOps skills.

- LinkedIn: https://www.linkedin.com/in/maryajayisam/
- Website: https://yourtechiehub.com

---

Built as a hands-on Cloud & DevOps engineering project at Your Techie Hub.

Learn. Build. Grow.
