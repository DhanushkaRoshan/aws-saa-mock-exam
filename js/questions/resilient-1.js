// Domain 2: Design Resilient Architectures — high availability, load balancing, Auto Scaling
QB.add('Resilient', 'RES', [
["A web application runs on a single EC2 instance. The company wants the application to stay available if an Availability Zone fails. What should a solutions architect do?",
 ["Run instances in an Auto Scaling group across at least two Availability Zones behind an Application Load Balancer", "Use a larger instance type", "Take daily EBS snapshots", "Add a second EBS volume"],
 0, "An Auto Scaling group spanning multiple AZs behind a load balancer keeps the application running and replaces failed instances if an AZ goes down."],

["A company runs an Amazon RDS for MySQL database. It needs automatic failover to a standby in another Availability Zone with no data loss if the primary fails. What should be enabled?",
 ["RDS Multi-AZ deployment", "A read replica in the same AZ", "Automated backups only", "Performance Insights"],
 0, "RDS Multi-AZ keeps a synchronously replicated standby in another AZ and fails over automatically, usually in 1–2 minutes, without data loss."],

["Which statement about RDS Multi-AZ (single standby) deployments is correct?",
 ["The standby instance cannot serve read traffic", "The standby can be used to scale read traffic", "Replication to the standby is asynchronous", "The standby is in another Region"],
 0, "In a Multi-AZ DB instance deployment, the standby is for failover only and does not serve reads. A Multi-AZ DB cluster deployment has two readable standbys."],

["A company needs an RDS for PostgreSQL deployment with fast failover (typically under 35 seconds) and the ability to serve read traffic from standby instances. What should be used?",
 ["A Multi-AZ DB cluster deployment with two readable standby instances", "A single-AZ DB instance with read replicas in the same AZ", "A Multi-AZ DB instance deployment", "An RDS Custom instance"],
 0, "Multi-AZ DB clusters have one writer and two readable standbys in three AZs, with faster failover and a reader endpoint."],

["An Auto Scaling group uses EC2 health checks. Instances are running, but the application on some instances has stopped responding, and users get errors through the ALB. How can the group automatically replace these instances?",
 ["Enable ELB health checks for the Auto Scaling group", "Increase the desired capacity", "Use a larger instance type", "Enable detailed monitoring"],
 0, "With ELB health checks enabled, the Auto Scaling group treats instances that fail the load balancer's application-level health check as unhealthy and replaces them."],

["A company wants traffic to its application to keep flowing evenly when instances in one Availability Zone are unhealthy. The ALB targets are registered in two AZs. Which feature helps the ALB send traffic only to healthy targets?",
 ["ALB health checks route traffic only to healthy targets in any enabled AZ", "Sticky sessions", "Connection draining", "Path-based routing"],
 0, "Load balancers stop routing to targets that fail health checks. With multiple AZs enabled, healthy targets in other AZs continue to receive traffic."],

["Which load balancer should be used for an application that needs extreme performance, static IP addresses per AZ, and TCP/UDP traffic handling?",
 ["Network Load Balancer", "Application Load Balancer", "Classic Load Balancer", "Gateway Load Balancer"],
 0, "NLBs operate at layer 4, handle millions of requests per second with low latency, and offer a static IP (or Elastic IP) per AZ."],

["An application needs to route requests to different target groups based on URL path (/api and /images). Which load balancer supports this?",
 ["Application Load Balancer", "Network Load Balancer", "Gateway Load Balancer", "Classic Load Balancer"],
 0, "ALBs support layer 7 content-based routing using paths, hostnames, headers, query strings, and source IPs."],

["During scale-in, users report that in-flight requests fail when instances are terminated. What should be configured to let existing requests complete?",
 ["Deregistration delay (connection draining) on the target group", "Cross-zone load balancing", "Sticky sessions", "A larger health check interval"],
 0, "Deregistration delay keeps existing connections open for a set time while the target is deregistered, so in-flight requests can finish."],

["A legacy application stores session data in memory on each EC2 instance. Users get logged out when the ALB sends them to a different instance. What is the BEST long-term fix that also improves resilience?",
 ["Store session data externally in Amazon ElastiCache or DynamoDB and make the instances stateless", "Enable sticky sessions permanently", "Use a single large instance", "Increase the instance memory"],
 0, "Moving session state to a shared data store makes instances stateless, so any instance can serve any request and failures don't lose sessions. Sticky sessions are only a workaround."],

["An Auto Scaling group must keep exactly 4 instances running at all times across two AZs, replacing any that fail. How should it be configured?",
 ["Set minimum, maximum, and desired capacity to 4", "Set minimum to 0 and maximum to 4", "Use scheduled scaling only", "Set desired capacity to 8"],
 0, "Setting min = max = desired = 4 maintains a fixed fleet size while the group still replaces unhealthy instances."],

["A company wants a highly available shared file system that multiple Linux EC2 instances in different AZs can mount at the same time. Which service should be used?",
 ["Amazon EFS (Regional, Standard)", "Amazon EBS gp3 volume", "Instance store", "Amazon S3 Glacier"],
 0, "EFS Regional file systems store data redundantly across multiple AZs and can be mounted concurrently by thousands of instances over NFS."],

["Which statements about Amazon Aurora storage are correct? (Choose TWO.)",
 ["Aurora keeps six copies of data across three Availability Zones", "Aurora storage automatically grows as needed", "Aurora storage is a single EBS volume in one AZ", "Aurora requires manual storage provisioning in 1 TB increments", "Aurora keeps two copies of data in one AZ"],
 [0, 1], "Aurora's distributed storage keeps six copies across three AZs and grows automatically up to the maximum size."],

["An Aurora MySQL cluster has a writer and two Aurora Replicas. What happens if the writer instance fails?",
 ["Aurora promotes one of the Aurora Replicas to be the new writer, usually within about 30 seconds", "The cluster is unavailable until the writer is restored from a backup", "A new instance is created from a snapshot in another Region", "The replicas become read-only forever"],
 0, "Aurora automatically fails over to a replica (based on failover priority tiers), and the cluster endpoint points to the new writer."],

["A company wants Aurora failover to promote a specific replica first because it has the largest instance size. What should be configured?",
 ["Set that replica's failover priority to tier 0", "Put that replica in another Region", "Disable the other replicas", "Use a custom endpoint"],
 0, "Aurora promotes replicas based on priority tiers (0 is highest). Within a tier, the largest replica is chosen."],

["An application connects to an Aurora cluster. Which endpoint should the application use for writes so that it automatically follows failovers?",
 ["The cluster (writer) endpoint", "An instance endpoint of the current writer", "The reader endpoint", "The IP address of the writer"],
 0, "The cluster endpoint always points to the current primary instance, so writes continue to work after failover."],

["An application tier experiences unpredictable traffic spikes. The company wants the Auto Scaling group to keep average CPU utilization at about 50%. Which scaling policy should be used?",
 ["Target tracking scaling policy", "Scheduled scaling", "Simple scaling with manual triggers", "Fixed capacity"],
 0, "Target tracking adjusts capacity to keep a metric, such as average CPU, near a target value, similar to a thermostat."],

["A company knows that traffic increases every weekday at 8 AM. Instances take 10 minutes to start and warm up. How can the Auto Scaling group be ready in time?",
 ["Use scheduled scaling to increase capacity before 8 AM (or predictive scaling)", "Use simple scaling based on CPU", "Increase the health check grace period", "Use a larger instance type all day"],
 0, "Scheduled or predictive scaling adds capacity ahead of known demand, so instances are ready before the traffic arrives."],

["New instances launched by an Auto Scaling group take 5 minutes to boot and install software, and they are marked unhealthy and terminated before they finish. What should be adjusted?",
 ["Increase the health check grace period (or use lifecycle hooks / warm pools)", "Decrease the desired capacity", "Disable health checks completely", "Use a smaller instance type"],
 0, "The health check grace period delays health checks until the instance has had time to start. Lifecycle hooks and warm pools also help with long boot times."],

["A company wants to reduce scale-out time for an application that has a long initialization process. Which Auto Scaling feature keeps pre-initialized instances ready to serve?",
 ["Warm pools", "Scheduled actions", "Instance refresh", "Termination policies"],
 0, "Warm pools keep pre-initialized instances in a stopped (or running/hibernated) state so they can enter service quickly."],

["A company needs to run a custom script to drain work and upload logs before an instance is terminated by Auto Scaling. What should be used?",
 ["An Auto Scaling lifecycle hook for the terminating state", "A scheduled action", "A target tracking policy", "An EBS snapshot policy"],
 0, "Lifecycle hooks pause instances in the Terminating:Wait (or Pending:Wait) state so custom actions can run before the transition completes."],

["A company wants to roll out a new AMI to all instances in an Auto Scaling group gradually while keeping a minimum percentage of healthy capacity. Which feature should be used?",
 ["Instance refresh", "Scheduled scaling", "Warm pools", "Lifecycle hooks only"],
 0, "Instance refresh replaces instances in batches based on a minimum healthy percentage, using the updated launch template."],

["An application runs in an Auto Scaling group in a single AZ. Which change improves fault tolerance the MOST?",
 ["Add subnets from additional AZs to the Auto Scaling group", "Increase the instance size", "Increase the maximum capacity", "Add another EBS volume"],
 0, "Spreading instances across multiple AZs protects against the failure of a single AZ."],

["Which TWO features of Elastic Load Balancing improve availability? (Choose TWO.)",
 ["Health checks that stop routing to unhealthy targets", "Distributing traffic across targets in multiple Availability Zones", "Encryption of EBS volumes", "Storing session data in the load balancer", "Running in a single subnet"],
 [0, 1], "Health checks and multi-AZ distribution let the load balancer route around failed targets and AZs."],

["A company runs an NLB with targets in two AZs. One AZ has 2 targets and the other has 8. Traffic per target is uneven. What should be enabled to spread traffic evenly across all targets?",
 ["Cross-zone load balancing", "Sticky sessions", "Deregistration delay", "Slow start mode"],
 0, "Cross-zone load balancing distributes traffic evenly across all registered targets in all enabled AZs. It is on by default for ALBs and off by default for NLBs."],

["A stateful application requires that a user's requests go to the same target for the duration of their session. Which ALB feature provides this?",
 ["Sticky sessions (session affinity)", "Cross-zone load balancing", "Path-based routing", "Connection draining"],
 0, "Sticky sessions use cookies to bind a user's session to a specific target."],

["A company wants to avoid a single point of failure for NAT in its VPC with private subnets in three AZs. What is the recommended design?",
 ["Create a NAT gateway in each AZ and route each private subnet to the NAT gateway in its own AZ", "Use one NAT gateway in one AZ", "Use one NAT instance", "Route private subnets to the internet gateway"],
 0, "NAT gateways are redundant within one AZ only. One NAT gateway per AZ removes cross-AZ dependency and protects against an AZ failure."],

["An application uses a single EC2 instance as a NAT instance. What is the main resilience risk?",
 ["It is a single point of failure that must be managed and scaled by the customer", "It cannot use security groups", "It cannot be in a public subnet", "It supports only IPv6"],
 0, "A NAT instance is a self-managed single instance. NAT gateways are managed, highly available within an AZ, and scale automatically."],

["A company wants to protect against an EC2 instance becoming impaired because of an underlying hardware issue, without needing an Auto Scaling group. The instance uses only EBS storage. What can be configured?",
 ["EC2 automatic recovery (simplified automatic recovery or a CloudWatch alarm with the recover action)", "Instance store volumes", "A placement group", "Detailed monitoring only"],
 0, "Automatic recovery moves the instance to new hardware while keeping its instance ID, private IPs, Elastic IPs, and metadata, if the instance fails a system status check."],

["Which statements describe Availability Zones correctly? (Choose TWO.)",
 ["Each AZ is one or more discrete data centers with redundant power and networking", "AZs within a Region are connected with low-latency, high-bandwidth networking", "An AZ spans multiple Regions", "All AZs share a single power source", "Each Region has exactly one AZ"],
 [0, 1], "AZs are physically separate data center groups in a Region, isolated from each other's failures but connected by low-latency links."],

["A company runs an application on EC2 that writes data to an EBS volume. It must be able to recover the volume if the AZ becomes unavailable. What should be done?",
 ["Take regular EBS snapshots, which are stored redundantly in the Region, and restore volumes in another AZ", "Increase the volume size", "Use io2 Block Express", "Use EBS Multi-Attach"],
 0, "EBS volumes are replicated only within their AZ. Snapshots are stored in S3 across multiple AZs and can be restored in any AZ in the Region."],

["Several EC2 instances in the same AZ need concurrent block-level access to a single volume for a clustered application. Which feature supports this?",
 ["EBS Multi-Attach with io1/io2 volumes", "EBS gp2 volumes", "Instance store", "EBS st1 volumes"],
 0, "Multi-Attach lets a Provisioned IOPS SSD (io1/io2) volume attach to multiple Nitro instances in the same AZ. The application must manage concurrent writes."],

["A company wants a relational database that continues to serve reads in other AZs and replaces failed storage nodes automatically, with minimal management. Which service fits BEST?",
 ["Amazon Aurora", "Self-managed MySQL on a single EC2 instance", "Amazon RDS Single-AZ", "Amazon Redshift"],
 0, "Aurora has self-healing distributed storage across three AZs, up to 15 replicas, and automatic failover."],

["What is the effect of the default termination policy in an Auto Scaling group across multiple AZs during scale-in?",
 ["It first balances instances across AZs, then picks instances with the oldest launch template or configuration, and then those closest to the next billing hour", "It always terminates the newest instance", "It terminates instances at random in any AZ", "It never terminates instances"],
 0, "The default policy aims to keep AZs balanced, then prefers instances with older launch configurations or templates."],

["A company's application uses an ALB. The team wants slow responses from targets to be detected and those targets to receive less traffic automatically. Which ALB feature helps?",
 ["Automatic target weights (anomaly mitigation) with the weighted random routing algorithm", "Sticky sessions", "Path-based routing", "Fixed response actions"],
 0, "ALB automatic target weights detect anomalous targets and shift traffic away from them."],

["A web tier uses Auto Scaling with an ALB. The database is a single-AZ RDS instance. What is the weakest link for availability, and how should it be fixed?",
 ["The single-AZ database; enable RDS Multi-AZ", "The ALB; add a second ALB", "The Auto Scaling group; set a fixed size", "The VPC; create a second VPC"],
 0, "The single-AZ database is a single point of failure. Multi-AZ provides automatic failover."],

["Which AWS services are designed to be highly available across multiple AZs by default within a Region without extra configuration? (Choose TWO.)",
 ["Amazon S3 Standard", "Amazon DynamoDB", "Amazon EBS", "EC2 instance store", "A single EC2 instance"],
 [0, 1], "S3 Standard and DynamoDB store data redundantly across multiple AZs automatically. EBS and instance store are tied to a single AZ."],

["A company needs to make sure its application can handle the loss of one AZ in a three-AZ deployment without losing capacity. Normal load needs 6 instances. How many instances should run?",
 ["9 instances (3 per AZ)", "6 instances (2 per AZ)", "7 instances", "12 instances in one AZ"],
 0, "If one of three AZs fails, the remaining two must carry the full load: 6 instances / 2 AZs = 3 per AZ, so 9 instances in total (static stability)."],

["What does 'static stability' mean in AWS resilience design?",
 ["The system keeps working during an impairment without needing to make changes, such as launching new resources", "The system never changes its configuration", "The system uses only static websites", "The system scales only on a schedule"],
 0, "Statically stable systems are pre-provisioned so they continue operating through failures, such as an AZ loss, without relying on control-plane actions."],

["A company uses an ALB in front of EC2 instances. The ALB returns HTTP 503 errors. What is the most likely cause?",
 ["There are no registered healthy targets in the target group", "The ALB has no security group", "The instances have too much memory", "The DNS name is too long"],
 0, "An ALB returns 503 when the target group has no registered or healthy targets to route requests to."],

["A solutions architect must make an existing monolithic application on one EC2 instance more resilient with the LEAST code change. Which steps help? (Choose TWO.)",
 ["Create an AMI and run the application in an Auto Scaling group across multiple AZs behind an ALB", "Move the database to RDS Multi-AZ", "Rewrite the application in a different language", "Move the instance into a larger single AZ", "Disable health checks"],
 [0, 1], "Running copies of the application in a multi-AZ Auto Scaling group and moving the database to a managed Multi-AZ service greatly improve resilience without rewriting the application."],

["An application uses Amazon ElastiCache for Redis OSS for session data. The company wants automatic failover if the primary node fails. What should be configured?",
 ["A replication group with replicas in multiple AZs and Multi-AZ with automatic failover enabled", "A single-node cluster", "Memcached with multiple nodes", "Daily snapshots only"],
 0, "ElastiCache for Redis OSS/Valkey supports Multi-AZ with automatic failover to a read replica in another AZ."],

["Which load balancer feature allows newly registered targets to receive a gradually increasing share of traffic so they can warm up caches?",
 ["Slow start mode", "Sticky sessions", "Cross-zone load balancing", "Deregistration delay"],
 0, "ALB slow start linearly increases the share of requests sent to a newly registered target during a configured period."],

["A company has a mixed fleet in an Auto Scaling group: On-Demand for baseline and Spot for extra capacity. What feature allows multiple instance types and purchase options in one group?",
 ["A mixed instances policy with a launch template", "A launch configuration", "A placement group", "A scheduled action"],
 0, "Mixed instances policies let one Auto Scaling group use multiple instance types and both On-Demand and Spot Instances, improving availability and cost."],

["An application must be resilient to the failure of an entire AWS Region for read traffic only, with writes in a single Region. Which Aurora feature supports this with low-latency reads in other Regions?",
 ["Aurora Global Database", "Aurora Replicas in the same Region", "Aurora Backtrack", "Aurora Serverless v2 in one AZ"],
 0, "Aurora Global Database replicates to secondary Regions with typically under one second of lag, serving local reads and enabling fast Regional failover."],

["Which TWO actions help an application survive the failure of individual EC2 instances? (Choose TWO.)",
 ["Use an Auto Scaling group with health checks to replace failed instances", "Design instances to be stateless so any instance can serve any request", "Store all state on instance store volumes", "Use a single large instance", "Hard-code instance IP addresses in clients"],
 [0, 1], "Automatic replacement and stateless design let the system lose instances without impact. Clients should use a load balancer DNS name, not instance IPs."],

["A company runs Microsoft SQL Server on Amazon RDS and needs high availability within a Region. Which option is supported?",
 ["RDS Multi-AZ for SQL Server (using database mirroring or Always On availability groups)", "Aurora SQL Server edition", "DynamoDB global tables", "RDS read replicas only"],
 0, "RDS for SQL Server supports Multi-AZ deployments, implemented with Always On availability groups or database mirroring."],

["A company deploys an application on Amazon ECS with the Fargate launch type and wants tasks spread across AZs and replaced automatically if they fail. What should be used?",
 ["An ECS service with a desired count, subnets in multiple AZs, and an ALB", "Run tasks manually with RunTask", "A single task in one subnet", "A scheduled task"],
 0, "ECS services keep the desired number of tasks running, spread across AZs by default, and replace failed tasks. They integrate with load balancers."],

["Which metric is the BEST choice for a target tracking policy for a web application behind an ALB where requests per instance determine load?",
 ["ALBRequestCountPerTarget", "NetworkPacketsIn", "DiskReadOps", "CPUCreditBalance"],
 0, "ALBRequestCountPerTarget is a predefined target tracking metric that scales based on the number of requests each target handles."]
]);
