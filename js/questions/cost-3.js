// Domain 4: Design Cost-Optimized Architectures — networking, data transfer and databases
QB.add('Cost', 'COST', [
["EC2 instances in private subnets download large amounts of data from Amazon S3 in the same Region through a NAT gateway, and NAT gateway charges are high. What is the MOST cost-effective fix?",
 ["Create an S3 gateway VPC endpoint and update the route tables", "Add more NAT gateways", "Move the instances to a different Region", "Use S3 Transfer Acceleration"],
 0, "Gateway endpoints for S3 and DynamoDB are free and route traffic directly, avoiding NAT gateway per-GB processing charges."],

["Which data transfer is typically free of charge?",
 ["Data transfer between EC2 and S3 in the same Region", "Data transfer between EC2 instances in different AZs", "Data transfer out to the internet beyond the free tier", "Data transfer between Regions"],
 0, "Same-Region transfer between EC2 and S3 is free. Cross-AZ, cross-Region, and internet egress are charged."],

["A company's microservices in three AZs send heavy traffic to each other, and inter-AZ data transfer costs are high. Which design change reduces these costs while keeping high availability?",
 ["Use AZ-aware routing so services prefer instances in the same AZ (for example, disable cross-zone load balancing where suitable or use topology-aware routing)", "Move all services to one AZ only", "Use NAT gateways between services", "Use public IP addresses between services"],
 0, "Keeping traffic within an AZ when possible avoids inter-AZ charges while keeping the multi-AZ deployment for resilience."],

["A company has a NAT gateway in one AZ that serves private subnets in three AZs. Besides resilience, what cost issue does this create?",
 ["Cross-AZ data transfer charges for traffic from other AZs to the NAT gateway", "NAT gateways are free in one AZ", "There is no cost impact", "Elastic IPs are charged per AZ"],
 0, "Traffic from other AZs to a single NAT gateway incurs inter-AZ data transfer charges, in addition to being a single point of failure."],

["A company wants to reduce data transfer costs for serving large files to internet users from EC2 instances. What should it do?",
 ["Use Amazon CloudFront to cache and deliver the content", "Use larger EC2 instances", "Use a NAT gateway", "Use VPC peering"],
 0, "CloudFront reduces origin data transfer through caching, has lower egress rates than EC2, and data transfer from AWS origins to CloudFront is free."],

["A company connects many VPCs to on-premises networks. It is considering a central egress VPC with NAT gateways through Transit Gateway instead of NAT gateways in every VPC. What is the trade-off?",
 ["Fewer NAT gateways reduce hourly charges, but Transit Gateway adds per-attachment and per-GB processing charges", "It is always more expensive", "It removes all data transfer charges", "It requires Direct Connect"],
 0, "Centralized egress can save on NAT gateway hourly costs for many VPCs, but Transit Gateway data processing charges must be considered."],

["A company transfers 50 TB per month from its data center to AWS and back. Which connection option can reduce data transfer out costs compared with the internet?",
 ["AWS Direct Connect, which has lower data transfer out rates", "Site-to-Site VPN", "S3 Transfer Acceleration", "AWS Client VPN"],
 0, "Direct Connect data transfer out pricing is lower than internet data transfer out, which can save money for large, consistent volumes."],

["Which RDS option reduces cost for a database that runs 24/7 for the next 3 years?",
 ["RDS Reserved Instances", "On-Demand DB instances", "Spot DB instances", "Aurora Serverless v2 at maximum capacity"],
 0, "RDS Reserved Instances give significant discounts in exchange for a 1- or 3-year commitment for steady workloads."],

["A development database is used only during working hours. How can a company reduce its RDS cost?",
 ["Stop the RDS instance outside working hours (it can be stopped for up to 7 days at a time) or use Aurora Serverless v2 with scale to zero", "Buy a 3-year RI", "Enable Multi-AZ", "Increase storage"],
 0, "Stopping instances avoids compute charges while stopped (storage is still billed). Aurora Serverless v2 can scale to zero ACUs when idle."],

["A company has a new application with unknown, spiky database traffic and long idle periods. Which database option is MOST cost-effective?",
 ["Amazon Aurora Serverless v2 or DynamoDB on-demand", "A large provisioned RDS instance", "Redshift provisioned cluster", "RDS with Provisioned IOPS"],
 0, "Serverless database options scale with actual usage and minimize costs during idle periods."],

["A DynamoDB table has steady, predictable traffic throughout the day. Which capacity option is MOST cost-effective?",
 ["Provisioned capacity with auto scaling, plus reserved capacity for the baseline", "On-demand capacity", "DAX only", "Global tables"],
 0, "For predictable workloads, provisioned capacity (with reserved capacity) is cheaper than on-demand pricing."],

["A company stores large amounts of rarely accessed data in DynamoDB. How can it reduce storage cost while keeping the data in the same table?",
 ["Use the DynamoDB Standard-Infrequent Access (Standard-IA) table class", "Use DAX", "Use global tables", "Use strongly consistent reads"],
 0, "The Standard-IA table class reduces storage costs by up to 60% for tables where storage is the dominant cost."],

["A company uses DynamoDB to store session data that expires after 24 hours. How can it reduce storage costs at no extra cost?",
 ["Enable Time to Live (TTL) to delete expired items automatically", "Run a nightly scan and delete items", "Use global tables", "Use provisioned capacity"],
 0, "TTL deletes expired items without consuming write capacity, reducing storage costs."],

["A company runs a Redshift cluster used only during business hours. How can it reduce costs? (Choose TWO.)",
 ["Pause the cluster outside business hours (and resume when needed)", "Use Redshift Serverless so that it charges only when queries run", "Run the cluster 24/7 on larger nodes", "Create more snapshots every hour", "Use Dense Storage nodes with no compression"],
 [0, 1], "Pausing provisioned clusters stops compute billing, and Redshift Serverless bills only for compute used."],

["A company runs a read-heavy application on a large RDS instance. Which change could reduce cost while maintaining performance?",
 ["Add an ElastiCache layer to serve frequent reads, then downsize the database instance", "Add more Provisioned IOPS", "Enable Multi-AZ", "Use a larger instance"],
 0, "Caching frequent reads reduces database load, which can allow a smaller (cheaper) database instance."],

["A company uses Aurora and pays a lot for I/O operations because its workload is I/O-intensive. Which configuration can reduce costs?",
 ["Aurora I/O-Optimized cluster storage configuration", "Aurora Standard with more replicas", "Aurora Backtrack", "Enable Performance Insights"],
 0, "Aurora I/O-Optimized has no per-request I/O charges and can save up to 40% when I/O costs exceed about 25% of the Aurora bill."],

["A company runs Microsoft SQL Server on RDS with license-included pricing and uses only Standard edition features. Which options reduce cost? (Choose TWO.)",
 ["Use SQL Server Standard edition instead of Enterprise", "Right-size the DB instance based on Performance Insights and CloudWatch metrics", "Use Enterprise edition on a larger instance", "Enable Multi-AZ for development databases", "Add more read replicas than needed"],
 [0, 1], "Using the lowest edition that meets needs and right-sizing instances both lower licensing and compute costs."],

["A company is considering migrating from a commercial database (Oracle) to reduce licensing costs. Which AWS option is commonly recommended?",
 ["Migrate to Amazon Aurora PostgreSQL or MySQL using AWS SCT/DMS", "Move Oracle to larger EC2 instances", "Use Redshift for OLTP", "Use DynamoDB without changes"],
 0, "Aurora offers commercial-grade performance with open-source compatibility and no license fees, and AWS tools help with conversion and migration."],

["A company wants to reduce the cost of an RDS database that has many unused provisioned IOPS. What should it do?",
 ["Switch to gp3 storage or lower the provisioned IOPS based on actual usage", "Increase IOPS", "Enable Multi-AZ", "Add read replicas"],
 0, "Provisioned IOPS are charged whether used or not. Matching provisioned performance to actual needs saves money."],

["A company's application sends data from EC2 in us-east-1 to an S3 bucket in eu-west-1 every day. Which cost applies?",
 ["Inter-Region data transfer charges", "No charges", "Only S3 request charges in us-east-1", "Direct Connect charges"],
 0, "Data transfer between Regions is charged per GB. Keeping data and compute in the same Region avoids this cost."],

["Which TWO practices reduce data transfer costs in AWS? (Choose TWO.)",
 ["Keep compute and data in the same Region and, where possible, the same AZ", "Use VPC endpoints for AWS services instead of NAT gateways", "Route all traffic through the internet", "Replicate all data to every Region", "Use public IPs for internal communication"],
 [0, 1], "Locality and private endpoints avoid inter-Region, inter-AZ, and NAT processing charges."],

["A company uses interface VPC endpoints for 20 AWS services in each of 30 VPCs. Endpoint costs are high. What can reduce them?",
 ["Centralize interface endpoints in a shared services VPC and share them through Transit Gateway with Route 53 private hosted zones", "Create more endpoints in each VPC", "Use NAT gateways instead in every VPC", "Use public IPs"],
 0, "Centralizing interface endpoints reduces the number of hourly endpoint charges, although Transit Gateway data processing must be considered."],

["A company is charged for public IPv4 addresses on many EC2 instances that don't need to be reachable from the internet. What should it do?",
 ["Remove public IPv4 addresses and use private subnets with load balancers, VPC endpoints, or IPv6 where possible", "Assign Elastic IPs to all instances", "Use more NAT gateways", "Use VPC peering"],
 0, "AWS charges for all public IPv4 addresses. Removing unnecessary public IPs and using private connectivity or IPv6 reduces costs."],

["A company's application in a private subnet calls DynamoDB heavily through a NAT gateway. How can it cut costs?",
 ["Add a DynamoDB gateway VPC endpoint", "Add an interface endpoint for S3", "Use a larger NAT gateway", "Move DynamoDB to a different Region"],
 0, "A free DynamoDB gateway endpoint removes NAT gateway processing charges for DynamoDB traffic."],

["A company uses Amazon ElastiCache nodes running 24/7 for production. How can it reduce costs?",
 ["Purchase ElastiCache reserved nodes (or use Database Savings Plans where available) and right-size node types", "Use On-Demand nodes only", "Increase the number of shards", "Enable Multi-AZ in development"],
 0, "Reserved nodes give discounts for steady usage. Right-sizing and Graviton-based node types also help."],

["A company stores time series data in RDS and the table is growing quickly, increasing costs. Most data older than 30 days is rarely queried. What could reduce costs?",
 ["Archive older data to S3 (in Parquet) and query it with Athena when needed, keeping only recent data in RDS", "Increase RDS storage", "Add read replicas", "Use Provisioned IOPS"],
 0, "Moving cold data to S3 reduces database storage and instance size needs. Athena can still query the archived data."],

["A company uses Amazon OpenSearch Service and keeps 1 year of logs on hot nodes. How can it reduce costs?",
 ["Use UltraWarm and cold storage tiers with Index State Management to move older indexes", "Add more hot data nodes", "Use larger instance types for all data", "Disable compression"],
 0, "UltraWarm and cold storage cost much less than hot storage for older, less frequently queried data."],

["A company runs its database workload on EC2 with self-managed MySQL, spending a lot of operational time on backups and patching. What is the cost benefit of moving to Amazon RDS?",
 ["Lower operational overhead (total cost of ownership) because AWS manages backups, patching, and failover", "RDS is always cheaper per hour than EC2", "RDS removes storage costs", "RDS is free with EC2"],
 0, "While RDS can cost more per hour than raw EC2, it reduces administration effort, which lowers total cost of ownership."],

["A company uses Kinesis Data Streams in provisioned mode with many shards that are mostly idle. How can it reduce costs?",
 ["Reduce the number of shards (merge shards) or switch to on-demand mode if traffic is unpredictable", "Add more shards", "Enable enhanced fan-out for all consumers", "Increase retention to 365 days"],
 0, "Provisioned shards are charged per hour. Matching shard count to actual throughput, or using on-demand mode for variable traffic, saves money."],

["A company uses an Application Load Balancer for a low-traffic internal tool. Which alternative might reduce cost?",
 ["Use Lambda function URLs or API Gateway HTTP APIs for a serverless tool, or share an existing ALB using host-based rules", "Add a second ALB", "Use a Network Load Balancer with Elastic IPs for each tool", "Use Global Accelerator"],
 0, "Each ALB has an hourly charge. Sharing one ALB across apps with listener rules, or using serverless endpoints, reduces costs."],

["A company is choosing between API Gateway REST APIs and HTTP APIs for a simple Lambda-backed API with JWT authorization. Which is MORE cost-effective?",
 ["HTTP APIs, which are cheaper per request and support JWT authorizers", "REST APIs, which are always cheaper", "WebSocket APIs", "Private REST APIs"],
 0, "HTTP APIs are designed for low-latency, cost-effective APIs and cost up to about 70% less than REST APIs, at the expense of some advanced features."],

["A company runs several applications that each have their own NAT gateway in the same VPC and AZ. What should it do?",
 ["Consolidate to one NAT gateway per AZ shared by all private subnets in that AZ", "Add more NAT gateways", "Replace NAT gateways with internet gateways in private subnets", "Use VPC peering"],
 0, "One NAT gateway per AZ can serve all private subnets in that AZ. Extra NAT gateways add hourly charges without benefit."],

["A company uses Direct Connect and the Site-to-Site VPN for backup. The VPN is rarely used. Which statement about costs is correct?",
 ["The VPN connection still has an hourly charge even when traffic is low", "The VPN is free when not used", "Direct Connect is free when VPN is configured", "VPN charges only apply to on-premises equipment"],
 0, "Site-to-Site VPN connections are billed hourly, plus data transfer. The backup VPN is usually much cheaper than a second Direct Connect connection."],

["A company has data in S3 in us-east-1 and users in Europe download it frequently. How can it reduce latency and data transfer cost at the same time?",
 ["Use CloudFront in front of the bucket", "Replicate to every European Region", "Use S3 Transfer Acceleration for downloads", "Use Direct Connect for users"],
 0, "CloudFront caches content near users and has lower data transfer rates than S3 direct egress."],

["Which TWO database options can reduce costs for a read-heavy workload compared with scaling up the primary? (Choose TWO.)",
 ["Read replicas to distribute read traffic", "A cache such as ElastiCache or DAX", "Provisioned IOPS on the primary only", "Multi-AZ standby for reads", "Larger primary instance"],
 [0, 1], "Read replicas and caches add read capacity more cheaply than a larger primary. Multi-AZ instance standbys don't serve reads."],

["A company runs Aurora with several large replicas used only for nightly reporting. How can it reduce costs?",
 ["Use Aurora Serverless v2 replicas that scale down when idle, or create a clone for reporting when needed", "Keep large provisioned replicas running 24/7", "Add more replicas", "Use Multi-AZ"],
 0, "Serverless v2 replicas scale with demand, and clones are created only when needed, avoiding idle replica costs."],

["A company uses Amazon MQ and wants to cut costs for a development broker. What should it do?",
 ["Use a single-instance broker with a small instance type for development", "Use an active/standby broker", "Use the largest instance type", "Use a RabbitMQ cluster deployment"],
 0, "Non-production environments rarely need high availability. Single-instance brokers and small instance types reduce costs."],

["A company's application performs many small writes to DynamoDB that could be grouped. What reduces write costs?",
 ["Use BatchWriteItem where possible and design items to minimize write size (write units are per 1 KB)", "Use strongly consistent reads", "Use transactions for every write", "Use a global secondary index for every attribute"],
 0, "Write capacity is based on item size in 1 KB units. Smaller items and avoiding unnecessary indexes reduce write costs. Transactions cost twice as much."],

["A company has many global secondary indexes on a DynamoDB table, and costs are high. What should it consider?",
 ["Remove unused GSIs and project only needed attributes into indexes", "Add more GSIs", "Use strongly consistent reads on GSIs", "Enable global tables"],
 0, "Each GSI consumes write capacity and storage. Removing unused indexes and limiting projections reduces costs."],

["A company runs a reporting job that reads an entire DynamoDB table nightly with Scan operations. How can it lower cost? (Choose TWO.)",
 ["Export the table to S3 and query it with Athena", "Use eventually consistent reads for scans", "Use strongly consistent reads", "Add a DAX cluster for scans", "Increase provisioned write capacity"],
 [0, 1], "Exporting to S3 avoids consuming read capacity, and eventually consistent reads cost half as much as strongly consistent reads."],

["A company wants to reduce costs for Amazon CloudWatch, which has become expensive due to custom metrics and detailed logs. Which actions help? (Choose TWO.)",
 ["Set log retention policies and reduce log verbosity", "Use metric filters or embedded metric format judiciously and remove unused custom metrics", "Send all debug logs to CloudWatch at maximum frequency", "Create alarms for every metric", "Store logs forever"],
 [0, 1], "Shorter retention and less verbose logging reduce ingestion and storage costs. Removing unused custom metrics reduces metric charges."],

["Which CloudWatch Logs log class can reduce ingestion costs for logs that don't need real-time features such as live tail or metric filters?",
 ["Infrequent Access log class", "Standard log class", "Detailed monitoring", "High-resolution metrics"],
 0, "The Infrequent Access log class has lower ingestion prices for logs that are queried less often and don't need advanced features."],

["A company uses Amazon EKS and runs many small clusters for each team, each with control plane charges. How can it reduce costs?",
 ["Consolidate workloads into fewer shared clusters with namespaces and resource quotas", "Create more clusters", "Use extended support for old Kubernetes versions", "Use larger nodes for each cluster"],
 0, "Each EKS cluster has an hourly control plane fee (higher under extended support). Fewer shared clusters reduce this overhead."],

["Why can running old Kubernetes versions on Amazon EKS increase costs?",
 ["Clusters on versions in extended support are charged a higher hourly control plane fee", "Old versions require Dedicated Hosts", "Old versions cannot use Spot", "Old versions require more NAT gateways"],
 0, "EKS extended support adds a higher per-cluster hourly charge compared with standard support, so upgrading saves money."],

["A company uses Amazon RDS Multi-AZ for development and test databases. What is a cost-saving recommendation?",
 ["Use Single-AZ deployments for non-production databases", "Use Multi-AZ DB clusters for all environments", "Add read replicas", "Use Provisioned IOPS"],
 0, "Multi-AZ roughly doubles instance costs. Non-production databases usually don't need it."],

["A company sends large application logs from EC2 to an on-premises SIEM over the internet. What are the cost considerations?",
 ["Data transfer out to the internet is charged; filtering, compressing, or processing logs in AWS reduces the volume sent", "Data transfer out is free", "Only inbound transfer is charged", "Logs are free with CloudWatch"],
 0, "Outbound data transfer is charged per GB. Reducing the volume sent lowers the cost."],

["A company wants to use AWS Global Accelerator only where needed because it adds cost. In which case is it MOST justified?",
 ["For global non-HTTP (TCP/UDP) applications needing static IPs and fast failover", "For a static website already served via CloudFront", "For internal traffic within a VPC", "For S3 uploads within the same Region"],
 0, "Global Accelerator has a fixed hourly fee plus data transfer premium, so it is most valuable for global TCP/UDP apps needing static IPs and fast failover."],

["Which TWO services can reduce load on databases and therefore reduce database instance costs? (Choose TWO.)",
 ["Amazon ElastiCache", "Amazon CloudFront caching of dynamic responses where possible", "Amazon Inspector", "AWS Config", "AWS Artifact"],
 [0, 1], "Caching at the application or edge layer reduces database queries, which can allow smaller database instances."],

["A company migrates an on-premises application to AWS and expects heavy data transfer between the application and a database that remains on premises. What is the cost risk?",
 ["Data transfer out of AWS to on premises is charged per GB, so a chatty hybrid design can be expensive", "Hybrid traffic is always free", "Only inbound traffic is charged", "Direct Connect makes all traffic free"],
 0, "Outbound data transfer from AWS is charged. Moving the database together with the application, or reducing chattiness, lowers costs."],

["A company uses a NAT gateway for EC2 instances to reach an external SaaS API, sending 10 TB per month. How can it reduce NAT gateway processing costs?",
 ["Use AWS PrivateLink if the SaaS provider offers an endpoint service", "Add more NAT gateways", "Use public IPs on instances", "Use VPC peering with the internet"],
 0, "If the provider supports PrivateLink, traffic goes through an interface endpoint, which may be cheaper than NAT processing and also more secure."],

["A company keeps a large RDS snapshot for each day for 2 years. Costs are rising. What should it do?",
 ["Set a retention strategy (for example, daily for 30 days, monthly for 2 years) using AWS Backup and export old snapshots to S3 in Parquet if needed for analytics", "Keep all daily snapshots forever", "Copy each snapshot to three Regions", "Take hourly snapshots"],
 0, "Tiered retention reduces the number of stored snapshots. Snapshot exports to S3 can be cheaper for long-term analytics needs."]
]);
