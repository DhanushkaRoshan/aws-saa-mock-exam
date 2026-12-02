// Domain 2: Design Resilient Architectures — containers, storage, hybrid connectivity and migration
QB.add('Resilient', 'RES', [
["A company wants to run containers without managing servers or clusters of EC2 instances, with each task isolated and placed across AZs. Which option should be used?",
 ["Amazon ECS or Amazon EKS with AWS Fargate", "Amazon ECS on self-managed EC2 instances", "Docker on a single EC2 instance", "AWS Batch on one instance"],
 0, "Fargate is a serverless compute engine for containers. AWS manages the infrastructure, and tasks or pods run in the subnets (AZs) you choose."],

["A company runs Kubernetes on premises and wants a managed Kubernetes control plane on AWS that runs across multiple AZs. Which service should be used?",
 ["Amazon EKS", "Amazon ECS", "AWS App Runner", "AWS Elastic Beanstalk"],
 0, "Amazon EKS provides a managed, highly available Kubernetes control plane running across multiple AZs, compatible with standard Kubernetes tooling."],

["An ECS service runs 6 tasks on EC2 instances in an Auto Scaling group across three AZs. Which feature scales the EC2 instances automatically based on the tasks' needs?",
 ["ECS capacity providers with managed scaling", "Route 53 health checks", "Service Connect", "Task placement constraints only"],
 0, "Capacity providers with managed scaling adjust the Auto Scaling group size based on the resources needed by ECS tasks."],

["Which ECS task placement strategy helps maximize availability by placing tasks evenly across AZs?",
 ["spread with the attribute ecs.availability-zone", "binpack on memory", "random", "A placement constraint memberOf a single instance"],
 0, "The spread strategy distributes tasks evenly based on an attribute such as availability-zone. binpack minimizes the number of instances used."],

["A company wants a fully managed service to deploy a containerized web application from source or an image, with automatic scaling, load balancing, and TLS, and almost no infrastructure configuration. Which service fits BEST?",
 ["AWS App Runner", "Amazon EKS on EC2", "Amazon EC2 with Docker", "AWS Batch"],
 0, "App Runner builds and runs web applications and APIs from source code or container images, handling scaling, load balancing, and certificates."],

["Containers in multiple ECS tasks need a shared, persistent file system that survives task restarts and is available across AZs. Which storage should be used?",
 ["Amazon EFS mounted in the task definition", "The container's ephemeral storage", "An EBS volume attached to one container instance", "Instance store"],
 0, "ECS (on EC2 and Fargate) supports EFS volumes, which are shared, persistent, and Regional across AZs."],

["Which statement about Amazon S3 durability and availability is correct?",
 ["S3 Standard is designed for 99.999999999% (11 nines) durability by storing data across at least three AZs", "S3 Standard stores data in a single AZ", "S3 One Zone-IA stores data across three AZs", "S3 has 99% durability"],
 0, "S3 Standard stores data redundantly across a minimum of three AZs. One Zone-IA stores data in a single AZ and can be lost if that AZ is destroyed."],

["A company stores re-creatable thumbnail images and wants the lowest-cost S3 storage class. Losing data in an AZ disaster is acceptable. Which storage class fits?",
 ["S3 One Zone-Infrequent Access", "S3 Standard", "S3 Standard-IA", "S3 Glacier Deep Archive"],
 0, "One Zone-IA costs less because data is stored in one AZ. It is suited to data that can be re-created and is accessed infrequently."],

["Which EC2 storage option is lost when an instance is stopped or terminated?",
 ["Instance store volumes", "EBS volumes with DeleteOnTermination disabled", "Amazon EFS", "Amazon S3"],
 0, "Instance store is temporary block storage physically attached to the host. Data is lost when the instance stops, hibernates, or terminates, or if the disk fails."],

["A company wants on-premises applications to have a highly available, dedicated private connection to AWS. What is the MOST resilient design?",
 ["Two Direct Connect connections at two different Direct Connect locations (and optionally a VPN backup)", "One Direct Connect connection", "One Site-to-Site VPN connection", "A single internet connection"],
 0, "AWS recommends multiple connections across separate Direct Connect locations for maximum resilience. A Site-to-Site VPN can act as a lower-cost backup."],

["A company has one Direct Connect connection and wants a low-cost backup path if it fails. What should be used?",
 ["An AWS Site-to-Site VPN connection over the internet as a backup", "A second VPC", "VPC peering", "A NAT gateway"],
 0, "A Site-to-Site VPN can serve as a backup to Direct Connect, with BGP preferring the Direct Connect path when available."],

["Which statements about AWS Site-to-Site VPN are correct? (Choose TWO.)",
 ["Each VPN connection has two tunnels terminating in different AZs for redundancy", "Traffic is encrypted with IPsec", "It provides a dedicated private physical connection", "It guarantees consistent latency", "It requires Direct Connect"],
 [0, 1], "Site-to-Site VPN uses IPsec over the internet and has two tunnels for redundancy. For consistent performance, Direct Connect is used."],

["A company with many VPCs in several Regions wants on-premises sites connected to all of them through a single Direct Connect connection. Which components are used?",
 ["A Direct Connect gateway associated with Transit Gateways (via a transit VIF) or virtual private gateways", "A NAT gateway in each VPC", "VPC peering to on-premises", "A gateway VPC endpoint"],
 0, "A Direct Connect gateway connects a Direct Connect connection to VPCs or Transit Gateways in multiple Regions."],

["A company plans to migrate an on-premises Oracle database to Amazon Aurora PostgreSQL with minimal downtime. Which services should be used? (Choose TWO.)",
 ["AWS Schema Conversion Tool (or DMS Schema Conversion) to convert the schema", "AWS Database Migration Service with full load and change data capture (CDC)", "AWS Snowball Edge for continuous replication", "AWS DataSync for database transactions", "Amazon S3 Transfer Acceleration"],
 [0, 1], "SCT or DMS Schema Conversion converts the schema for a heterogeneous migration, and DMS migrates the data with ongoing replication to minimize downtime."],

["A company must migrate 80 TB of data to AWS. Its internet connection is 100 Mbps, and the migration must finish in 2 weeks. What should be used?",
 ["AWS Snowball Edge devices", "AWS DataSync over the internet", "S3 Transfer Acceleration", "A Site-to-Site VPN"],
 0, "At 100 Mbps, 80 TB would take more than two months. Snowball Edge devices physically ship data to AWS much faster."],

["A company needs to move 50 TB of files from an on-premises NFS server to Amazon EFS over a 10 Gbps Direct Connect link, with data validation and scheduling. Which service should be used?",
 ["AWS DataSync", "AWS Snowmobile", "AWS Storage Gateway Volume Gateway", "Amazon S3 Transfer Acceleration"],
 0, "DataSync transfers data online between on-premises storage (NFS, SMB, HDFS, object) and AWS storage services, with encryption, validation, and scheduling."],

["A company wants to migrate hundreds of on-premises VMs to EC2 with minimal downtime by using continuous replication and automated conversion. Which service should be used?",
 ["AWS Application Migration Service (MGN)", "AWS DataSync", "AWS Snowball", "AWS Backup"],
 0, "AWS MGN replicates source servers continuously to AWS and launches them as EC2 instances with a short cutover window (rehost / lift-and-shift)."],

["A company wants to discover its on-premises servers, their dependencies, and utilization to plan a migration. Which service helps?",
 ["AWS Application Discovery Service (with AWS Migration Hub)", "AWS Trusted Advisor", "Amazon Inspector", "AWS Config"],
 0, "Application Discovery Service collects server inventory, utilization, and dependency data, which can be viewed in Migration Hub."],

["A company stores data in an S3 bucket that must not be lost if objects are overwritten by an application bug. What is the simplest protection?",
 ["Enable S3 Versioning", "Enable Transfer Acceleration", "Use S3 One Zone-IA", "Enable static website hosting"],
 0, "Versioning keeps previous versions when objects are overwritten, so they can be recovered."],

["An application writes temporary scratch data at very high IOPS. The data can be regenerated if lost. Which storage is MOST suitable and cost-effective?",
 ["EC2 instance store", "EBS io2 Block Express", "Amazon EFS", "Amazon S3 Standard"],
 0, "Instance store gives very high I/O performance at no extra cost and is ideal for temporary data that can be re-created."],

["Which TWO services provide managed file systems that can be deployed across multiple AZs for high availability? (Choose TWO.)",
 ["Amazon FSx for NetApp ONTAP (Multi-AZ)", "Amazon FSx for Windows File Server (Multi-AZ)", "Amazon FSx for Lustre scratch file systems", "EC2 instance store", "EBS gp3"],
 [0, 1], "FSx for NetApp ONTAP and FSx for Windows File Server offer Multi-AZ deployments. FSx for Lustre scratch file systems are not replicated."],

["A company running containers on EKS wants worker nodes to be replaced automatically and updated with minimal effort. Which option should be used?",
 ["EKS managed node groups (or EKS Auto Mode / Fargate)", "Self-managed EC2 instances without Auto Scaling", "A single large EC2 instance", "Manual SSH updates"],
 0, "Managed node groups automate provisioning and lifecycle management of worker nodes in Auto Scaling groups, including updates. EKS Auto Mode and Fargate reduce management further."],

["A company deploys applications with AWS Elastic Beanstalk. It wants zero-downtime deployments where a new environment is created and traffic is switched after testing. Which deployment approach is this?",
 ["Blue/green deployment with an environment URL (CNAME) swap", "All at once", "Rolling without additional batch", "In-place deployment"],
 0, "Elastic Beanstalk blue/green deployments create a separate environment and swap CNAMEs to switch traffic, allowing quick rollback."],

["An application on EC2 uses a database hosted on the same instance. The company wants better resilience with minimal effort. What should it do?",
 ["Move the database to Amazon RDS with Multi-AZ", "Add a second EBS volume", "Increase the instance size", "Enable termination protection"],
 0, "A managed Multi-AZ database separates data from the application server and provides automatic failover."],

["A company uses AWS DMS to migrate a database with ongoing replication. It wants the replication instance to be highly available. What should be configured?",
 ["A Multi-AZ DMS replication instance", "A larger single-AZ instance", "Two separate tasks writing to the same target", "A NAT gateway"],
 0, "DMS supports Multi-AZ replication instances with a standby in another AZ for automatic failover."],

["A company uses AWS Storage Gateway Volume Gateway in cached mode. Where is the primary data stored?",
 ["In Amazon S3, with frequently accessed data cached on premises", "Entirely on premises, with snapshots in S3", "In Amazon EFS", "In Amazon DynamoDB"],
 0, "In cached mode, primary data is stored in S3 and frequently accessed data is cached locally. In stored mode, primary data is on premises with asynchronous backups to S3 as EBS snapshots."],

["A company wants immutable infrastructure: servers are never patched in place but replaced by new instances from a new AMI. What benefit does this provide?",
 ["Consistent, repeatable deployments with easy rollback and fewer configuration drift problems", "Lower storage costs", "No need for monitoring", "Faster network performance"],
 0, "Immutable infrastructure avoids drift, makes deployments predictable, and allows rollback by redeploying the previous version."],

["A company wants infrastructure to be re-created exactly in another Region during a disaster. Which practice supports this?",
 ["Define all infrastructure as code with AWS CloudFormation or AWS CDK", "Document click-by-click console steps", "Take screenshots of the configuration", "Use only manually configured resources"],
 0, "Infrastructure as code makes environments repeatable and quick to deploy in any Region."],

["An application processes jobs on EC2 Spot Instances. Which designs make it resilient to Spot interruptions? (Choose TWO.)",
 ["Use checkpoints and store progress externally (for example, in S3 or DynamoDB)", "Diversify across multiple instance types and AZs, using capacity-optimized allocation", "Store all job state in instance memory only", "Use a single instance type in one AZ", "Ignore the two-minute interruption notice"],
 [0, 1], "Checkpointing allows work to resume, and diversifying instance pools reduces the chance of interruptions and capacity shortages."],

["How much warning does EC2 give before reclaiming a Spot Instance?",
 ["A two-minute interruption notice (plus an earlier rebalance recommendation in some cases)", "No warning at all", "A 30-minute warning", "A 24-hour warning"],
 0, "EC2 provides a two-minute interruption notice through instance metadata and EventBridge. Rebalance recommendations may arrive earlier."],

["A company runs a batch workload of thousands of independent jobs that can tolerate retries. It wants AWS to manage the compute fleet and job queues. Which service should be used?",
 ["AWS Batch", "AWS Step Functions alone", "Amazon EMR", "Amazon Lightsail"],
 0, "AWS Batch manages job queues and dynamically provisions compute (EC2, Spot, or Fargate), with automatic retries for failed jobs."],

["A company needs a highly available relational database with SQL Server features but does not want to manage the OS. Which service should be used?",
 ["Amazon RDS for SQL Server with Multi-AZ", "SQL Server on a single EC2 instance", "Amazon DynamoDB", "Amazon Redshift"],
 0, "RDS for SQL Server is managed and supports Multi-AZ for high availability."],

["Which TWO statements about Amazon EBS snapshots are correct? (Choose TWO.)",
 ["Snapshots are incremental, storing only changed blocks after the first snapshot", "Snapshots can be copied to other Regions", "Snapshots are stored in the same AZ as the volume only", "Deleting a snapshot always deletes data needed by later snapshots", "Snapshots cannot be encrypted"],
 [0, 1], "EBS snapshots are incremental and stored regionally, and they can be copied across Regions and accounts (with encryption options)."],

["A company wants EBS snapshots to restore volumes with full performance immediately, without the initial latency of lazy loading. Which feature should be used?",
 ["EBS fast snapshot restore", "EBS Snapshots Archive", "Recycle Bin", "Multi-Attach"],
 0, "Fast snapshot restore pre-initializes snapshots in chosen AZs so new volumes deliver full performance immediately."],

["A company wants protection against accidental deletion of EBS snapshots and AMIs, with the ability to recover them for a period. Which feature should be used?",
 ["Recycle Bin retention rules", "EBS Multi-Attach", "Fast snapshot restore", "Elastic Volumes"],
 0, "Recycle Bin keeps deleted snapshots and AMIs for a retention period so they can be restored."],

["A company migrates a stateful web application to AWS and wants to keep it in a single AZ for now. Which risk should the solutions architect communicate?",
 ["An AZ failure would cause an outage, because there is no redundancy across AZs", "Data will be lost every day", "The application cannot use EBS", "Costs will be higher than multi-AZ"],
 0, "Single-AZ deployments have no protection against AZ-level failures. Multi-AZ design is recommended for production."],

["A company uses AWS Transit Gateway to connect VPCs and on-premises networks. How is Transit Gateway itself made highly available?",
 ["It is a Regional, highly available managed service. You attach a subnet in each AZ to the VPC attachment", "You deploy two Transit Gateways in one AZ", "You run it on EC2 instances", "It requires a NAT gateway per AZ"],
 0, "Transit Gateway is a managed Regional service. For VPC attachments, choose one subnet per AZ so traffic can flow in each AZ."],

["An application in AWS calls an on-premises API over a single VPN tunnel. When the tunnel fails, the application stops working. What should be done?",
 ["Configure both tunnels of the VPN connection with BGP (dynamic routing) for automatic failover", "Use a larger EC2 instance", "Use static routes on one tunnel only", "Add more subnets"],
 0, "Each Site-to-Site VPN has two tunnels. Using both with dynamic routing gives automatic failover if one tunnel goes down."],

["Which features of Amazon EFS support resilience? (Choose TWO.)",
 ["Regional file systems store data across multiple AZs", "EFS replication can keep a copy in another Region", "EFS volumes are attached to a single instance", "EFS stores data on instance store", "EFS One Zone stores data across three AZs"],
 [0, 1], "EFS Regional storage spans multiple AZs, and replication provides a cross-Region copy. One Zone stores data in a single AZ."],

["A company wants to move a containerized application from EC2 to a managed environment, and keep the same container images. What is the easiest path with high availability?",
 ["Create an ECS service on Fargate across multiple AZs behind an ALB, using the images stored in Amazon ECR", "Convert containers into AMIs", "Rewrite the application as Lambda functions", "Run containers on a single Lightsail instance"],
 0, "ECS on Fargate runs existing container images without server management, and services span multiple AZs with load balancing."],

["A company has 5 PB of data in an on-premises data center and wants to move it to AWS. The network is slow. Which approach is recommended?",
 ["Use multiple AWS Snowball Edge devices in parallel (Snowmobile has been retired for new orders)", "Use DataSync over the internet", "Use S3 Transfer Acceleration", "Use a single Snowcone"],
 0, "Very large offline transfers use multiple Snowball Edge devices. AWS Snowmobile is no longer offered for new customers."],

["A company replicates on-premises databases to RDS during a migration. Which DMS feature validates that the source and target data match?",
 ["DMS data validation", "DMS table mapping", "DMS endpoints", "DMS premigration assessment only"],
 0, "DMS data validation compares source and target rows to confirm that data was migrated accurately."],

["An application uses RDS for MySQL. The team wants to run a major version upgrade with minimal downtime and an easy rollback. Which feature should be used?",
 ["Amazon RDS Blue/Green Deployments", "Modify the instance in place during peak hours", "Take a snapshot and delete the instance", "Enable Performance Insights"],
 0, "RDS Blue/Green Deployments create a synchronized staging environment and switch over in typically under a minute, keeping the old environment for rollback."],

["A company wants to make sure that a CloudFormation stack update that fails does not leave resources half-updated. What is the default behavior?",
 ["CloudFormation automatically rolls back to the last known stable state", "CloudFormation deletes the stack", "CloudFormation leaves resources in the failed state", "CloudFormation retries forever"],
 0, "By default, a failed stack update rolls back changes to the previous working state."],

["A company wants hybrid DNS so that both on-premises and AWS resources can resolve each other's private names, with high availability. What should be configured?",
 ["Route 53 Resolver inbound and outbound endpoints with IP addresses in at least two AZs", "A single DNS server on EC2", "Public hosted zones only", "A NAT gateway"],
 0, "Resolver endpoints use ENIs in multiple AZs for redundancy and support forwarding in both directions."],

["A company uses AWS Outposts to run workloads on premises with AWS services. What should it consider for resilience?",
 ["Outposts depend on a reliable connection to the parent AWS Region, and redundant power, networking, and multiple Outposts may be needed", "Outposts are automatically multi-Region", "Outposts never need a connection to AWS", "Outposts include unlimited capacity"],
 0, "Outposts are managed from the parent Region and need a reliable connection (service link). On-premises redundancy must be designed by the customer."],

["A company uses Amazon ECS. A new deployment introduced a bug and tasks keep failing health checks. Which feature automatically rolls back the deployment?",
 ["ECS deployment circuit breaker with rollback enabled", "Service auto scaling", "Task placement strategies", "Capacity providers"],
 0, "The deployment circuit breaker detects failed deployments and can automatically roll back to the last completed deployment."],

["A company needs to make sure its data in Amazon S3 is protected against the loss of an entire Region. What should it do?",
 ["Configure Cross-Region Replication to a bucket in another Region", "Use S3 Standard only", "Enable S3 Inventory", "Enable static website hosting"],
 0, "S3 Standard protects against AZ failures. To protect against a Regional event, replicate data to another Region."],

["Which TWO AWS services can automatically replace failed compute capacity without custom scripts? (Choose TWO.)",
 ["Amazon EC2 Auto Scaling", "Amazon ECS services", "Amazon S3 Glacier", "AWS Artifact", "Amazon Macie"],
 [0, 1], "Auto Scaling groups replace unhealthy instances, and ECS services restart failed tasks to keep the desired count."]
]);
