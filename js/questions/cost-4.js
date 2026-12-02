// Domain 4: Design Cost-Optimized Architectures — cost management tools and cost-aware architecture
QB.add('Cost', 'COST', [
["A company wants to be alerted when its monthly AWS spending is forecast to exceed $10,000. Which service should be used?",
 ["AWS Budgets with a forecasted cost alert", "AWS Cost Explorer only", "AWS Trusted Advisor", "Amazon CloudWatch Logs"],
 0, "AWS Budgets lets you set cost and usage budgets and sends alerts when actual or forecasted amounts exceed thresholds."],

["A finance team wants to visualize and analyze AWS costs over the past 12 months, grouped by service and linked account, and forecast future spend. Which tool should be used?",
 ["AWS Cost Explorer", "AWS Pricing Calculator", "AWS Artifact", "AWS Config"],
 0, "Cost Explorer provides interactive reports of historical costs and usage, with filtering, grouping, and forecasting."],

["A company needs the most detailed billing data, at the resource and hourly level, delivered to S3 for analysis with Athena and QuickSight. What should be used?",
 ["AWS Cost and Usage Report (CUR) / Data Exports", "AWS Budgets", "Cost Explorer daily view", "AWS Health Dashboard"],
 0, "The Cost and Usage Report (now part of AWS Data Exports, including CUR 2.0) delivers detailed line-item billing data to S3 for analysis."],

["A company wants to charge back AWS costs to departments. Which practice should it implement first?",
 ["Apply consistent cost allocation tags (such as Department and Project) and activate them in the Billing console", "Create one account for all departments without tags", "Use IAM groups per department", "Use VPC peering"],
 0, "Activated cost allocation tags let costs be grouped by tag values in Cost Explorer, CUR, and Budgets for chargeback and showback."],

["A company wants to be notified automatically when its spending pattern changes unusually, such as a sudden spike in one service. Which service uses machine learning to detect this?",
 ["AWS Cost Anomaly Detection", "AWS Budgets fixed thresholds", "AWS Artifact", "Amazon Inspector"],
 0, "Cost Anomaly Detection uses ML to identify unusual spend and sends alerts with root cause analysis."],

["A company wants to automatically stop EC2 instances in a development account when its monthly budget is exceeded. Which feature supports this?",
 ["AWS Budgets actions", "Cost Explorer reports", "AWS Pricing Calculator", "S3 lifecycle rules"],
 0, "Budgets actions can apply IAM policies or SCPs or stop EC2 and RDS instances automatically when thresholds are crossed."],

["A company with many AWS accounts wants to organize costs by business unit without relying only on tags. Which features help? (Choose TWO.)",
 ["Use a multi-account structure in AWS Organizations aligned with business units", "Use AWS Cost Categories to group accounts and tags into business units", "Use one account for everything", "Use security groups", "Use Route 53 hosted zones"],
 [0, 1], "Separate accounts give clear cost boundaries, and Cost Categories map accounts, tags, and services to business units in billing reports."],

["Which AWS tool estimates the monthly cost of a solution before any resources are created?",
 ["AWS Pricing Calculator", "AWS Cost Explorer", "AWS Budgets", "AWS Cost and Usage Report"],
 0, "Pricing Calculator models solutions and estimates their costs before deployment."],

["A company uses AWS Organizations and wants to stop member accounts from launching expensive instance types, such as large GPU instances. What should be used?",
 ["An SCP that denies ec2:RunInstances for specific instance types using the ec2:InstanceType condition", "AWS Budgets reports", "Cost Explorer filters", "AWS Artifact"],
 0, "SCPs can deny launching specific instance types across accounts, which prevents unexpected high spend."],

["A startup wants to understand which AWS resources are free and which are charged during its first year. Which offering should it be aware of?",
 ["The AWS Free Tier (free plan credits and always-free offers)", "AWS Enterprise Support", "Reserved Instances", "AWS Marketplace"],
 0, "The AWS Free Tier provides limited free usage of many services. New accounts get credits under the free plan, and some offers are always free."],

["Which TWO architectural principles help optimize cost in the AWS Well-Architected Framework? (Choose TWO.)",
 ["Adopt a consumption model: pay only for the resources you use", "Measure overall efficiency and attribute expenditure", "Provision for peak capacity permanently", "Avoid managed services", "Never review costs after deployment"],
 [0, 1], "Cost optimization principles include a consumption model, measuring efficiency, using managed services to reduce operational costs, and analyzing and attributing spend."],

["A company processes uploaded images: resizing takes 2 seconds per image, with about 10,000 images per day spread unevenly. Currently, two EC2 instances run 24/7. Which architecture is MOST cost-effective?",
 ["S3 event notifications triggering AWS Lambda functions for resizing", "Four EC2 instances behind an ALB", "A Redshift cluster", "An EMR cluster running 24/7"],
 0, "With low and uneven volume, Lambda charges only for actual processing time and scales automatically, avoiding paying for idle instances."],

["A company runs a container-based API with steady 24/7 traffic of thousands of requests per second. Which option is likely the MOST cost-effective?",
 ["ECS on EC2 (or Fargate) with Savings Plans covering the baseline", "Lambda for every request at maximum memory", "Dedicated Hosts", "Running on a single huge instance with no scaling"],
 0, "For consistently high utilization, container instances or Fargate with Savings Plans are usually cheaper than per-request serverless pricing."],

["A company wants to reduce operational costs and avoid managing servers for a new web application with variable traffic. Which combination is MOST appropriate?",
 ["Amazon S3 and CloudFront for the frontend, API Gateway and Lambda for the backend, and DynamoDB for data", "EC2 instances with self-managed databases", "Dedicated Hosts with Oracle", "Redshift for transactions"],
 0, "A serverless architecture removes server management and charges based on use, which suits variable traffic."],

["Which statement BEST describes how to choose between serverless and provisioned compute for cost?",
 ["Serverless is usually cheaper for low or spiky utilization; provisioned capacity with commitments is often cheaper for high, steady utilization", "Serverless is always cheaper", "Provisioned is always cheaper", "Costs are identical in all cases"],
 0, "The best choice depends on utilization. Pay-per-use suits intermittent loads, while committed capacity suits steady loads."],

["A company hosts a static marketing website on EC2 instances with an ALB. What is the MOST cost-effective alternative?",
 ["Host the static site in S3 and serve it through CloudFront", "Use larger EC2 instances", "Use Dedicated Instances", "Use Elastic Beanstalk with Multi-AZ RDS"],
 0, "Static websites are cheaply hosted in S3, with CloudFront for performance and HTTPS. No servers are needed."],

["A company runs a queue-based worker system on EC2. The queue is empty most nights. How can it reduce costs?",
 ["Scale the worker Auto Scaling group based on queue depth, down to zero when the queue is empty", "Keep the maximum number of workers running", "Buy Reserved Instances for peak worker count", "Use Dedicated Hosts"],
 0, "Scaling on queue backlog (including to zero) ensures you pay only for workers when there is work to do."],

["A company's Lambda functions spend most of their execution time waiting for responses from slow external APIs. How can cost be reduced?",
 ["Use Step Functions to orchestrate waits (for example, with callbacks or Wait states) so the function doesn't pay for idle time", "Increase memory to the maximum", "Add provisioned concurrency", "Increase the timeout"],
 0, "Lambda bills for duration, including waiting. Step Functions Standard workflows charge per state transition, not wait time."],

["A company runs a monthly reporting job on a large EC2 instance that runs continuously but works only 2 days a month. What should be done?",
 ["Run the job on demand (for example, with AWS Batch, ECS tasks, or scheduled EC2 start/stop) only when needed", "Buy a 3-year RI for the instance", "Use Dedicated Hosts", "Increase the instance size"],
 0, "Running compute only when the job runs eliminates paying for 28 idle days each month."],

["A company has a web application that receives traffic only in one country during business hours. Which approach reduces cost? (Choose TWO.)",
 ["Use scheduled scaling to reduce capacity outside business hours", "Run the application in a Region close to that country only", "Deploy active-active in five Regions", "Keep peak capacity 24/7", "Use Global Accelerator for local users only"],
 [0, 1], "Scheduled scaling and a single nearby Region match capacity and footprint to real demand."],

["A company wants to see its Savings Plans and Reserved Instance utilization and coverage, to find unused commitments. Where can it find this?",
 ["Cost Explorer utilization and coverage reports", "AWS Artifact", "Amazon Inspector", "IAM Access Analyzer"],
 0, "Cost Explorer shows how much of your commitments are used (utilization) and how much of your usage is covered (coverage)."],

["A company uses tagging for cost allocation, but many resources are untagged. How can it enforce tagging at creation time?",
 ["Use SCPs or IAM policies that deny resource creation without required tags (aws:RequestTag), plus tag policies", "Use CloudFront", "Use S3 Inventory", "Use AWS Shield"],
 0, "Policy conditions on aws:RequestTag and aws:TagKeys can require tags when resources are created, and tag policies standardize values."],

["Which AWS Support plan feature can help a company optimize costs with guidance from AWS experts, such as Technical Account Managers and Trusted Advisor full checks?",
 ["Business, Enterprise On-Ramp, or Enterprise Support plans", "Basic Support only", "Developer Support only", "No support plan includes this"],
 0, "Higher support plans include full Trusted Advisor checks, and Enterprise plans include TAMs and cost optimization guidance."],

["A company runs EC2 instances with detailed monitoring and many custom metrics it never looks at. What should it do to cut costs?",
 ["Disable detailed monitoring and remove custom metrics that are not needed", "Enable more metrics", "Create more dashboards", "Increase log retention"],
 0, "Detailed monitoring and custom metrics are charged. Removing unused ones reduces CloudWatch costs."],

["A company is designing a data lake and wants the lowest cost for storage and query at petabyte scale with infrequent queries. Which architecture is MOST cost-effective?",
 ["Store data in S3 (with lifecycle rules) in Parquet and query with Athena", "Load all data into a provisioned Redshift cluster 24/7", "Store data in RDS", "Store data on EBS volumes attached to EC2"],
 0, "S3 provides cheap, durable storage, and Athena's pay-per-query model avoids paying for idle warehouse capacity."],

["A company sends millions of notifications per month and uses Lambda to call a third-party SMS provider. Which AWS service might reduce cost and complexity?",
 ["Amazon SNS or AWS End User Messaging for SMS", "Amazon EC2 Dedicated Hosts", "Amazon Redshift", "AWS Snowball"],
 0, "Using AWS messaging services can remove custom integration code and may lower costs for high-volume SMS delivery."],

["A company needs to choose an Auto Scaling configuration for a cost-sensitive web tier. Which settings help reduce costs? (Choose TWO.)",
 ["Use target tracking so capacity follows demand", "Set a reasonable minimum capacity instead of peak", "Set minimum capacity equal to peak capacity", "Disable scale-in", "Use the largest instance type available"],
 [0, 1], "Target tracking and a low minimum let capacity shrink when demand drops."],

["A company runs an application that uses an RDS database 24/7 and EC2 instances that are fully utilized. It wants to commit for 1 year to save money. Which purchases should it consider? (Choose TWO.)",
 ["Compute Savings Plans or EC2 Instance Savings Plans for the EC2 instances", "RDS Reserved Instances (or Database Savings Plans where available) for the database", "Spot Instances for the database", "Dedicated Hosts for all instances", "On-Demand Capacity Reservations without discounts"],
 [0, 1], "Commitment-based discounts for EC2 and RDS reduce costs for steady usage."],

["A company stores product images and wants to generate thumbnails only when a size is first requested, instead of pre-generating every size. Which design reduces storage and compute costs?",
 ["Generate thumbnails on demand with CloudFront and a Lambda function (or Lambda@Edge) and cache the results", "Pre-generate all possible sizes for every image", "Store all sizes on EBS", "Use a GPU instance 24/7"],
 0, "On-demand generation with caching avoids storing and computing variants that are never requested."],

["A company runs a 24/7 Amazon EMR cluster for occasional ad hoc queries. What is a more cost-effective option?",
 ["Use Amazon Athena or EMR Serverless for occasional queries", "Add more core nodes", "Use On-Demand for all nodes", "Use Dedicated Hosts"],
 0, "Pay-per-query or serverless options avoid paying for an idle cluster between queries."],

["Which TWO statements about AWS pricing models are correct? (Choose TWO.)",
 ["Most AWS services are pay-as-you-go with no upfront commitment", "Committing to usage (Savings Plans, RIs) gives discounts", "AWS charges a fixed monthly fee for all services regardless of usage", "Data transfer in from the internet is the most expensive item", "Prices are identical in all Regions"],
 [0, 1], "AWS uses pay-as-you-go pricing with discounts for commitments and volume. Prices vary by Region, and inbound data is generally free."],

["A company picks the AWS Region for a new workload. Its users are global and latency isn't critical. How can Region choice affect cost?",
 ["Prices for services differ between Regions, so choosing a lower-cost Region can reduce costs if compliance and latency allow", "Prices are identical in every Region", "Only data transfer differs between Regions", "Choosing more Regions always reduces cost"],
 0, "Service prices vary by Region. When latency and data residency allow, a lower-cost Region saves money."],

["A company's batch job reads data from S3 in us-east-1 but runs on EC2 in us-west-2. What should it change to reduce costs?",
 ["Run the compute in the same Region as the data", "Use larger instances", "Add a NAT gateway", "Use Transfer Acceleration"],
 0, "Running compute in the same Region as data avoids inter-Region data transfer charges."],

["A company has several accounts with Savings Plans purchased in one account, but some accounts don't benefit. What should it check?",
 ["Whether discount sharing is enabled for those accounts in the management account billing preferences", "Whether IAM users exist", "Whether VPCs are peered", "Whether CloudTrail is enabled"],
 0, "Commitment discount sharing can be turned off for specific accounts. It must be enabled to share benefits across the organization."],

["A company wants to understand the cost impact of its architecture choices, such as data transfer and request costs, before migrating. What should it do? (Choose TWO.)",
 ["Model the architecture in AWS Pricing Calculator", "Use AWS Migration Evaluator (or Migration Hub tools) to build a business case from on-premises data", "Migrate first and look at the bill later", "Assume all data transfer is free", "Use Amazon Macie"],
 [0, 1], "Pricing Calculator and Migration Evaluator help estimate costs and build a business case before migration."],

["A company uses AWS Step Functions Standard workflows for a high-volume, short-duration data processing pipeline with millions of executions per day. Costs are high. What should it change?",
 ["Use Express workflows, which are priced by duration and number of requests and suit high-volume short workflows", "Add more states", "Use Wait states", "Use Activities with EC2 workers"],
 0, "Standard workflows charge per state transition. Express workflows are much cheaper for high-volume, short-running executions."],

["A company uses Amazon SQS with many consumers that poll constantly with short polling, generating lots of empty receives. How can it reduce costs?",
 ["Enable long polling to reduce empty ReceiveMessage calls", "Use more queues", "Decrease the visibility timeout", "Use FIFO queues"],
 0, "SQS charges per request. Long polling reduces empty responses and thus the number of billable requests."],

["A company sends many small messages to SQS one at a time. What reduces the number of billable requests?",
 ["Use batch actions (SendMessageBatch, DeleteMessageBatch) for up to 10 messages per request", "Use larger visibility timeouts", "Use delay queues", "Use a DLQ"],
 0, "Batching combines up to 10 messages in one request (each 64 KB chunk counts as a request), reducing request costs."],

["A company wants to reduce the cost of its CI/CD build infrastructure, which runs on EC2 instances 24/7 but is used only during the workday. Which options help? (Choose TWO.)",
 ["Use AWS CodeBuild, which bills per build minute", "Use Spot Instances for build agents that scale with demand", "Use Dedicated Hosts", "Keep instances running for faster builds", "Buy 3-year RIs for peak capacity"],
 [0, 1], "Pay-per-minute managed builds and Spot-based scaling agents avoid paying for idle build capacity."],

["A company has unused AWS resources in many Regions that it doesn't operate in. How can it prevent this in the future?",
 ["Use an SCP to deny actions in unused Regions", "Use more IAM users", "Enable S3 versioning", "Use CloudFront"],
 0, "Region deny SCPs stop resources from being created in Regions the company doesn't use, avoiding forgotten resources and costs."],

["Which TWO services help find and remove waste such as idle RDS instances, underutilized EBS volumes, and idle load balancers? (Choose TWO.)",
 ["AWS Trusted Advisor", "AWS Cost Optimization Hub", "Amazon Inspector", "AWS WAF", "Amazon GuardDuty"],
 [0, 1], "Trusted Advisor and Cost Optimization Hub identify idle and underutilized resources and estimate savings."],

["A company runs an application on many m5 instances. Compute Optimizer recommends moving to m7g instances. What is the likely benefit?",
 ["Better price performance from Graviton3-based instances", "More expensive but slower instances", "Free instances", "No change"],
 0, "m7g instances use Graviton processors and typically cost less with better performance than older x86 instances."],

["A company runs a web application on Elastic Beanstalk with an RDS database inside the environment. It wants to reduce cost and decouple the database. What should it do?",
 ["Create the RDS database outside the Beanstalk environment and right-size it independently", "Add more environments with their own databases", "Use Dedicated Instances", "Increase the instance size"],
 0, "Decoupling RDS from the environment allows independent sizing, sharing across environments, and avoids accidental deletion."],

["A company uses AWS Fargate for tasks with 4 vCPU and 8 GB memory, but monitoring shows they use 0.5 vCPU and 1 GB. What should it do?",
 ["Right-size the task definitions to match actual usage", "Increase task size", "Use Dedicated Hosts", "Add more tasks"],
 0, "Fargate bills for requested vCPU and memory. Right-sizing tasks directly reduces cost."],

["Which TWO actions reduce costs for an application that uses Amazon CloudFront? (Choose TWO.)",
 ["Increase cache hit ratio by optimizing cache keys and TTLs", "Choose an appropriate price class", "Forward all headers to the origin", "Disable compression", "Use invalidations for every request"],
 [0, 1], "Higher cache hit ratios reduce origin costs, and price classes limit expensive edge locations. Invalidations beyond the free allowance cost money."],

["A company needs a cost-effective way to run a relational database for a small internal app with low usage. Which option is MOST suitable?",
 ["Aurora Serverless v2 (scales to zero when idle) or a small burstable RDS instance", "A large memory-optimized RDS instance with Multi-AZ", "Redshift provisioned", "Self-managed database on Dedicated Hosts"],
 0, "Small burstable instances or serverless databases match the low usage and avoid paying for unused capacity."],

["A company wants to use CloudFront flat-rate pricing plans for a website. What is a benefit?",
 ["A predictable monthly price that bundles CDN, security (WAF, DDoS protection), and other features without overage charges", "Free unlimited compute", "Free EC2 instances", "No need for an origin"],
 0, "CloudFront flat-rate plans combine delivery and security features for a fixed monthly price, making costs predictable."],

["A company keeps a large ElastiCache cluster sized for peak traffic that occurs only one week per month. What should it consider?",
 ["Use ElastiCache Serverless or scale the cluster (online resharding) based on demand", "Keep peak size all month", "Add more replicas", "Use Multi-AZ in development"],
 0, "Serverless or scaling the cluster to match demand avoids paying for peak capacity all month."],

["A company has a Lambda function that processes messages from SQS one at a time. Invocation costs are high. What can reduce them?",
 ["Increase the batch size (and batching window) so each invocation processes more messages", "Decrease the batch size to 1", "Add provisioned concurrency", "Use a FIFO queue"],
 0, "Larger batches reduce the number of invocations and request charges."],

["A company wants to reduce costs for development environments that are rebuilt often. Which practices help? (Choose TWO.)",
 ["Use infrastructure as code to create environments on demand and destroy them when not needed", "Use smaller instance sizes and Spot where appropriate", "Keep full production-size copies running permanently", "Enable Multi-AZ everywhere", "Use Provisioned IOPS for all volumes"],
 [0, 1], "On-demand environments and smaller or Spot resources cut non-production spending."],

["A company is migrating a data warehouse to AWS and expects heavy usage only during month-end. Which Redshift option is MOST cost-effective?",
 ["Redshift Serverless with base capacity settings, scaling for month-end", "A large provisioned cluster running 24/7", "RDS for MySQL", "EMR on Dedicated Hosts"],
 0, "Redshift Serverless charges for compute used, so cost follows the workload instead of paying for peak capacity all month."],

["A company is charged for data transfer when its EC2 instances in a VPC communicate using public IP addresses within the same Region. How can this be reduced?",
 ["Use private IP addresses for communication within the VPC", "Use Elastic IPs", "Use an internet gateway", "Use larger instances"],
 0, "Traffic using public or Elastic IP addresses is charged as data transfer even within the Region. Private IPs within an AZ are free."],

["Which TWO statements about AWS Budgets are correct? (Choose TWO.)",
 ["Budgets can track cost, usage, Savings Plans, and RI utilization and coverage", "Budgets can send notifications through email and Amazon SNS", "Budgets automatically lower AWS prices", "Budgets prevent all charges once a limit is reached by default", "Budgets replace consolidated billing"],
 [0, 1], "Budgets monitor costs, usage, and commitments and alert through email or SNS. Actions must be configured to take automatic steps."],

["A company wants to show each team a monthly cost report with only their own costs, without giving them access to the billing console for all accounts. Which approach works?",
 ["Give each team its own account(s) or use cost allocation tags with Cost Explorer access restricted by IAM, or share QuickSight dashboards built from CUR", "Give everyone access to the management account root user", "Email the full bill to everyone", "Disable billing reports"],
 0, "Separate accounts, tag-based reporting, and dashboards from CUR data provide team-specific visibility with least privilege."],

["A company uses Amazon Kinesis Data Firehose to deliver data to S3. How can it reduce S3 request and storage costs?",
 ["Increase buffer size and interval, and enable compression and Parquet conversion", "Decrease the buffer size to the minimum", "Disable compression", "Deliver each record as its own object"],
 0, "Larger buffers create fewer, bigger objects (fewer requests), and compression or columnar formats reduce storage and query costs."],

["A company is considering a lift-and-shift migration but expects to modernize later. Which statement about costs is accurate?",
 ["Rehosting is fastest, but optimizing (right-sizing, managed services, commitments) after migration is needed to realize cost savings", "Lift-and-shift always minimizes cost", "Modernization never reduces cost", "Costs are fixed after migration"],
 0, "Rehosting gets workloads to AWS quickly. Ongoing optimization and modernization unlock further savings."],

["A company runs Windows instances that are idle on weekends. Which option provides savings without changing the architecture?",
 ["Schedule instance stop/start with Instance Scheduler on AWS or Systems Manager", "Buy Windows Dedicated Hosts", "Use larger instance sizes", "Use io2 volumes"],
 0, "Scheduling stops during idle periods saves compute and license-included costs."],

["A company wants a single place to see and act on cost optimization recommendations, such as deleting idle resources and buying Savings Plans, across all member accounts. Which feature should the management account enable?",
 ["AWS Cost Optimization Hub", "AWS Artifact", "AWS Shield Advanced", "Amazon Detective"],
 0, "Cost Optimization Hub aggregates recommendations across accounts and Regions and helps prioritize by estimated savings."],

["A company needs to store application configuration and feature flags cheaply with fast access. Which option is MOST cost-effective?",
 ["AWS Systems Manager Parameter Store standard parameters or AWS AppConfig", "A dedicated RDS instance", "A Redshift cluster", "An EC2 instance running a key-value store 24/7"],
 0, "Parameter Store standard parameters are free, and AppConfig is a low-cost managed service for configuration and feature flags."],

["A company runs an ALB in front of a fleet of EC2 instances for an internal application with very low traffic. Which change could lower cost significantly?",
 ["Consolidate onto fewer, smaller instances or move the app to a serverless option such as App Runner or Lambda", "Add more instances", "Use Dedicated Instances", "Add a NAT gateway"],
 0, "Low-traffic applications are often overprovisioned. Consolidating or moving to serverless reduces both compute and load balancer costs."],

["Which statement BEST describes the trade-off of multi-Region active-active architectures with respect to cost?",
 ["They provide the highest availability but at the highest cost due to duplicate infrastructure and inter-Region data transfer", "They are always cheaper than single-Region designs", "They remove all data transfer costs", "They require no additional infrastructure"],
 0, "Active-active doubles infrastructure and adds replication costs. The business value of near-zero RTO must justify it."],

["A company has a requirement for RTO of 24 hours. It currently runs a warm standby in a second Region. What change reduces DR costs while meeting the requirement?",
 ["Move to a backup and restore strategy with infrastructure as code", "Move to multi-site active-active", "Add more instances in the DR Region", "Keep warm standby and add pilot light"],
 0, "A 24-hour RTO can be met with backup and restore, which costs much less than running a warm standby."],

["A company uses NAT gateways in three AZs for a development VPC that doesn't need high availability. What is a cost-saving option?",
 ["Use a single NAT gateway (accepting reduced resilience) or VPC endpoints to avoid NAT for AWS services", "Add more NAT gateways", "Use Elastic IPs on all instances", "Use Direct Connect"],
 0, "For non-production, one NAT gateway (and VPC endpoints for AWS services) reduces hourly and processing charges."],

["A company wants to reduce costs for AWS WAF on a CloudFront distribution with many rules. What should it consider?",
 ["Use managed rule groups wisely, remove unused rules, and consider flat-rate CloudFront plans that include WAF", "Add a rule for each IP address individually", "Attach WAF to every resource separately with duplicate rules", "Disable logging"],
 0, "WAF charges per web ACL, rule, and request. Consolidating rules (for example, with IP sets) and removing unused ones lowers costs."],

["Which TWO practices support cost optimization governance in a multi-account organization? (Choose TWO.)",
 ["Centralize billing with consolidated billing and Cost Explorer access for finance", "Use budgets and anomaly detection per account or cost category", "Allow every account to buy commitments independently without coordination", "Avoid tagging", "Disable Cost Explorer"],
 [0, 1], "Centralized billing visibility and budgets/anomaly alerts help control spending across many accounts."],

["A company runs a containerized application on Amazon ECS with EC2 capacity. The cluster's instances are only 30% utilized because tasks are spread thinly. How can it reduce the number of instances needed?",
 ["Use the binpack task placement strategy on CPU or memory with capacity provider managed scaling", "Use the spread strategy across all instances", "Add more container instances", "Use Dedicated Hosts"],
 0, "Binpack places tasks on as few instances as possible, and managed scaling can then remove unused instances, lowering cost."],

["A company wants to keep an archive of 200 TB of rarely accessed on-premises data in AWS for 10 years at the lowest cost, with existing backup software that writes to tape. Which solution fits BEST?",
 ["AWS Storage Gateway Tape Gateway, archiving virtual tapes to S3 Glacier Deep Archive", "Amazon EFS Standard", "Amazon EBS sc1 volumes", "Amazon S3 Standard with versioning"],
 0, "Tape Gateway works with existing backup software, and archiving virtual tapes to Glacier Deep Archive gives the lowest long-term storage cost."]
]);
