// Domain 2: Design Resilient Architectures — disaster recovery, backup and replication
QB.add('Resilient', 'RES', [
["A company needs a disaster recovery strategy with an RTO of 24 hours and an RPO of 24 hours at the LOWEST cost. Which strategy should be used?",
 ["Backup and restore", "Pilot light", "Warm standby", "Multi-site active-active"],
 0, "Backup and restore is the cheapest DR strategy and fits RTO/RPO measured in hours, since infrastructure is created from backups after a disaster."],

["A company wants a DR strategy where core components, such as a replicated database, are always running in the DR Region, but application servers are only started during a disaster. RTO is tens of minutes. Which strategy is this?",
 ["Pilot light", "Backup and restore", "Warm standby", "Multi-site active-active"],
 0, "Pilot light keeps critical data stores replicated and running in the DR Region, with other resources off or deployed from templates when needed."],

["A company runs a scaled-down but fully functional copy of its production environment in another Region that can be scaled up quickly in a disaster. Which DR strategy is this?",
 ["Warm standby", "Pilot light", "Backup and restore", "Cold site"],
 0, "Warm standby runs a smaller, fully working version of production in the DR Region that can handle traffic immediately and scale out."],

["A financial application requires an RTO and RPO of near zero, even if a whole Region fails. Which DR strategy should be used?",
 ["Multi-site active-active across Regions", "Backup and restore", "Pilot light", "Warm standby with daily backups"],
 0, "Active-active serves traffic from multiple Regions at the same time, giving near-zero RTO. RPO depends on the data replication approach."],

["What does RPO (recovery point objective) measure?",
 ["The maximum acceptable amount of data loss, measured in time since the last recovery point", "The maximum acceptable time to restore service", "The time between backups of logs only", "The percentage of uptime"],
 0, "RPO is the maximum acceptable time since the last data recovery point. RTO is the maximum acceptable delay before service is restored."],

["A company wants to centrally manage backups for EC2, EBS, RDS, DynamoDB, EFS, and FSx across accounts, with policies and cross-Region copies. Which service should be used?",
 ["AWS Backup", "Amazon Data Lifecycle Manager only", "AWS DataSync", "AWS Storage Gateway"],
 0, "AWS Backup centrally manages and automates backups across many AWS services, with backup plans, cross-Region and cross-account copies, and organization policies."],

["A company must protect backups from being deleted, even by administrators, to meet ransomware and compliance requirements. Which AWS Backup feature should be used?",
 ["AWS Backup Vault Lock in compliance mode", "Backup vault access policies only", "Lifecycle to cold storage", "Backup tags"],
 0, "Vault Lock enforces WORM on backup vaults. In compliance mode, after the grace period no one can delete recovery points or change the lock."],

["A company uses Amazon DynamoDB and needs to restore a table to any second in the last 35 days after accidental writes. What should be enabled?",
 ["DynamoDB point-in-time recovery (PITR)", "DynamoDB Streams", "DynamoDB Accelerator (DAX)", "On-demand capacity mode"],
 0, "PITR provides continuous backups and lets you restore a table to any point in time within the recovery window (up to 35 days)."],

["A company needs its DynamoDB table to be writable in two Regions with automatic replication, for an active-active application. What should be used?",
 ["DynamoDB global tables", "DynamoDB Streams with a Lambda copy function", "Cross-Region read replicas", "On-demand backups copied to another Region"],
 0, "Global tables replicate data across Regions automatically and support reads and writes in every replica Region."],

["A company uses Aurora MySQL and needs cross-Region DR with an RPO of about 1 second and an RTO under 1 minute. Which feature fits?",
 ["Aurora Global Database with managed failover or switchover", "Cross-Region snapshot copies every hour", "Aurora Replicas in the same Region", "Aurora Backtrack"],
 0, "Aurora Global Database replicates with typical lag under one second and can promote a secondary Region in about a minute."],

["A company uses RDS for PostgreSQL (not Aurora). It needs a copy of the database in another Region that can be promoted during a disaster. What should be used?",
 ["A cross-Region read replica", "Multi-AZ in the same Region", "An RDS Proxy", "A DB parameter group"],
 0, "RDS supports cross-Region read replicas with asynchronous replication. A replica can be promoted to a standalone database during DR."],

["An Aurora MySQL database had incorrect data written 10 minutes ago. The team wants to rewind the database in place quickly without restoring from a backup. Which feature should be used?",
 ["Aurora Backtrack", "Point-in-time restore to a new cluster", "Aurora Global Database", "Read replica promotion"],
 0, "Aurora MySQL Backtrack rewinds the cluster to a prior time in place within the backtrack window, without creating a new cluster."],

["Which S3 feature automatically copies objects to a bucket in a different Region for disaster recovery?",
 ["S3 Cross-Region Replication (CRR)", "S3 Same-Region Replication (SRR)", "S3 Transfer Acceleration", "S3 Inventory"],
 0, "CRR asynchronously replicates new objects to a bucket in another Region. Versioning must be enabled on both buckets."],

["A company needs predictable S3 replication with 99.99% of objects replicated within 15 minutes, backed by an SLA, plus replication metrics. What should be enabled?",
 ["S3 Replication Time Control (RTC)", "S3 Transfer Acceleration", "S3 Batch Replication only", "S3 Intelligent-Tiering"],
 0, "S3 RTC replicates most objects in seconds and 99.99% within 15 minutes, with an SLA and replication metrics and notifications."],

["A company enabled S3 replication on a bucket that already contains millions of objects. Existing objects were not replicated. How can they be replicated?",
 ["Use S3 Batch Replication", "Re-enable versioning", "Turn on Transfer Acceleration", "Wait 24 hours for automatic backfill"],
 0, "Live replication only applies to new objects. S3 Batch Replication replicates existing objects and objects that previously failed to replicate."],

["A company wants a cost-effective DR solution for on-premises physical and virtual servers, with continuous block-level replication to AWS and launch of recovery instances in minutes. Which service should be used?",
 ["AWS Elastic Disaster Recovery (AWS DRS)", "AWS Backup only", "AWS Snowball Edge", "AWS DataSync"],
 0, "AWS DRS continuously replicates servers to a low-cost staging area in AWS and launches fully provisioned recovery instances within minutes, with RPO of seconds."],

["Which TWO items help reduce RTO for a pilot light DR strategy? (Choose TWO.)",
 ["Keep infrastructure defined as code (for example, CloudFormation) to deploy quickly in the DR Region", "Pre-create AMIs and keep them copied to the DR Region", "Store backups only on tapes on-premises", "Wait to create the VPC until the disaster", "Disable DNS failover"],
 [0, 1], "Infrastructure as code and pre-staged AMIs let the environment be launched quickly when DR is invoked."],

["A company wants to copy EC2 AMIs and EBS snapshots to a DR Region automatically on a schedule. Which services can do this? (Choose TWO.)",
 ["AWS Backup with cross-Region copy rules", "Amazon Data Lifecycle Manager with cross-Region copy", "Amazon S3 Transfer Acceleration", "AWS Shield", "Amazon Inspector"],
 [0, 1], "AWS Backup and Data Lifecycle Manager can both automate snapshot and AMI creation with cross-Region copies."],

["A company needs to restore its EFS file system data if files are deleted accidentally. Which options provide backup for EFS? (Choose TWO.)",
 ["AWS Backup (automatic backups for EFS)", "EFS replication to another Region or AZ", "EBS snapshots of EFS", "S3 Object Lock on EFS", "Instance store"],
 [0, 1], "AWS Backup provides point-in-time backups for EFS, and EFS replication keeps a copy in another Region or AZ for DR. (Replication also copies deletions, so backups are needed for accidental deletion.)"],

["A company uses AWS Backup and wants backups from all accounts copied to an isolated, separately managed vault that attackers in a compromised account cannot reach. Which approach is BEST?",
 ["Cross-account copy to a vault in a dedicated backup account (or a logically air-gapped vault) with Vault Lock", "Keep backups in the same account", "Copy backups to an EBS volume", "Use public S3 buckets"],
 0, "Copying backups to a separate account with locked vaults (or logically air-gapped vaults) isolates them from a compromised source account."],

["A DR plan requires DNS to point users to the DR Region automatically when the primary Region's application is unhealthy. Which Route 53 configuration should be used?",
 ["Failover routing with health checks on the primary endpoint", "Simple routing", "Weighted routing with equal weights and no health checks", "Geolocation routing without health checks"],
 0, "Failover routing returns the secondary record when the health check on the primary fails."],

["A company needs to test its DR plan regularly without impacting production. Which practice is recommended?",
 ["Run regular game days and DR drills, for example by using AWS Fault Injection Service and test failovers", "Never test because it is risky", "Test only once when the plan is written", "Delete the production database to see what happens"],
 0, "Regular DR testing, including controlled fault injection, validates that recovery works and meets RTO/RPO."],

["A company wants to simulate AZ outages and EC2 instance failures to validate the resilience of its workload. Which managed service supports this?",
 ["AWS Fault Injection Service (FIS)", "AWS Config", "AWS Trusted Advisor", "Amazon Inspector"],
 0, "AWS FIS runs controlled fault injection experiments, such as stopping instances, injecting latency, or simulating AZ power interruptions."],

["A company wants a tool that assesses its applications against RTO/RPO targets, recommends improvements, and tracks resilience over time. Which service fits?",
 ["AWS Resilience Hub", "AWS Cost Explorer", "AWS Artifact", "Amazon Macie"],
 0, "AWS Resilience Hub assesses application resilience against defined RTO/RPO policies and gives recommendations."],

["A company uses Amazon Route 53 Application Recovery Controller. What is its main purpose?",
 ["To manage and coordinate failover across Regions and AZs with readiness checks and highly available routing controls", "To encrypt DNS queries", "To register domains", "To scan EC2 instances for vulnerabilities"],
 0, "Route 53 ARC provides readiness checks, routing controls, and zonal shift to help coordinate reliable recovery."],

["An application runs in one Region in three AZs. During an AZ impairment, the company wants to quickly move traffic away from the impaired AZ for its ALB. Which feature can do this?",
 ["Route 53 ARC zonal shift (or zonal autoshift)", "Cross-Region replication", "S3 RTC", "AWS Backup"],
 0, "Zonal shift temporarily moves traffic away from an AZ for supported load balancers, letting the workload recover using the other AZs."],

["A company keeps its DR environment in another Region. Which items must also be present in the DR Region for EC2-based workloads to start? (Choose TWO.)",
 ["AMIs copied to the DR Region", "KMS keys (or multi-Region replica keys) able to decrypt encrypted snapshots in the DR Region", "The same Elastic IP addresses as in the primary Region", "The primary Region's security group IDs", "The same subnet IDs"],
 [0, 1], "AMIs and KMS keys are Regional resources and must exist in the DR Region. Elastic IPs, security groups, and subnets are Region-specific and must be created separately."],

["A company needs a backup of its on-premises file servers in AWS, with local cached access to recent files. Which service provides this?",
 ["AWS Storage Gateway (S3 File Gateway or FSx File Gateway)", "AWS Snowmobile", "Amazon EBS", "Amazon CloudFront"],
 0, "Storage Gateway provides on-premises access to cloud storage with local caching. File Gateway stores files as objects in S3."],

["A company wants to replace physical tape backups with a cloud solution while keeping its existing backup software. Which service should be used?",
 ["AWS Storage Gateway Tape Gateway", "Amazon S3 File Gateway", "AWS DataSync", "Amazon EFS"],
 0, "Tape Gateway presents a virtual tape library (iSCSI VTL) to existing backup software and stores virtual tapes in S3 and Glacier."],

["A database team takes daily RDS snapshots. A new requirement states an RPO of 5 minutes. Which RDS feature meets this?",
 ["Automated backups with point-in-time recovery, which keeps transaction logs every 5 minutes", "Manual snapshots every 24 hours", "Multi-AZ only", "Performance Insights"],
 0, "RDS automated backups upload transaction logs about every 5 minutes, allowing restores to any point within the retention period, typically within the last 5 minutes."],

["Which statement about RDS automated backups and manual snapshots is correct?",
 ["Automated backups are deleted when the retention period ends (or when the instance is deleted, unless retained), while manual snapshots are kept until you delete them", "Manual snapshots expire after 35 days", "Automated backups can be kept forever", "Manual snapshots cannot be copied to another Region"],
 0, "Automated backups follow the retention period (up to 35 days). Manual snapshots persist until deleted and can be copied across Regions and accounts."],

["A company needs RDS automated backups to be available in another Region for DR without managing snapshot copies. What should be used?",
 ["RDS cross-Region automated backups replication", "Multi-AZ", "RDS Proxy", "An option group"],
 0, "RDS can replicate automated backups (snapshots and transaction logs) to another Region, enabling point-in-time restore there."],

["A company needs to recover its entire multi-tier application in another Region within 4 hours. Data changes constantly and RPO is 15 minutes. Which DR strategy is the MOST cost-effective that meets this?",
 ["Pilot light with continuous database replication and infrastructure as code", "Multi-site active-active", "Backup and restore with daily backups", "No DR"],
 0, "Pilot light with continuous replication meets a 15-minute RPO, and IaC can deploy the rest of the stack within 4 hours, at lower cost than warm standby or active-active."],

["A company runs a stateless web tier in two Regions with Route 53 latency-based routing and health checks. The database is DynamoDB global tables. What does this design provide?",
 ["Active-active multi-Region availability with automatic routing away from an unhealthy Region", "Backup and restore DR", "Pilot light DR", "Single-Region high availability only"],
 0, "Latency routing with health checks across two active Regions, combined with global tables, creates an active-active architecture."],

["When using DynamoDB global tables, what is the conflict resolution behavior for concurrent writes to the same item in different Regions (multi-Region eventual consistency mode)?",
 ["Last writer wins", "First writer wins", "Writes are rejected", "Both versions are kept"],
 0, "With multi-Region eventual consistency, global tables use last-writer-wins reconciliation. Multi-Region strong consistency mode is also available for zero-RPO needs."],

["A company wants to restore an accidentally deleted S3 object. Versioning is enabled. What should it do?",
 ["Delete the delete marker (or copy a previous version) to restore the object", "Contact AWS Support", "Restore from CloudTrail", "Enable versioning again"],
 0, "With versioning, deleting an object adds a delete marker. Removing the marker makes the previous version current again."],

["A company stores critical data in S3 in us-east-1. It needs a DR copy in eu-west-1 and wants the replicas to use a cheaper storage class. How can this be done?",
 ["Configure CRR and set the destination storage class (for example, S3 Standard-IA or Glacier) in the replication rule", "Use SRR", "Use lifecycle rules on the source only", "Use S3 Transfer Acceleration"],
 0, "Replication rules can specify a different storage class for replicas in the destination bucket."],

["Which TWO practices improve the reliability of backups? (Choose TWO.)",
 ["Regularly test restores from backups", "Store backup copies in a different Region and account", "Keep only one copy in the same account and Region", "Never automate backups", "Use the same credentials for production and backup administration"],
 [0, 1], "Tested restores prove backups work, and isolated copies protect against Regional failures and account compromise."],

["A company wants to restore a single file from an EBS snapshot without restoring the whole volume to an instance. Which feature can help?",
 ["EBS direct APIs or AWS Backup item-level restore (for supported resources)", "S3 Select", "Amazon Athena", "CloudFront"],
 0, "EBS direct APIs read snapshot blocks directly, and AWS Backup supports item-level restore for certain resources, avoiding full volume restores."],

["A company using EKS wants to back up Kubernetes cluster state and persistent volumes for DR. Which approach is supported?",
 ["Use AWS Backup support for EKS (or tools such as Velero) and store cluster manifests in Git", "Take an AMI of the control plane", "Back up etcd from the EKS control plane directly", "Use S3 Transfer Acceleration"],
 0, "The EKS control plane is managed by AWS. Cluster resources and persistent volumes can be backed up with AWS Backup for EKS or tools such as Velero, with manifests in version control."],

["A company uses FSx for Windows File Server for a critical file share. How can it achieve high availability across AZs?",
 ["Deploy a Multi-AZ FSx for Windows File Server file system", "Use a Single-AZ file system with daily backups only", "Use EBS Multi-Attach", "Use instance store"],
 0, "Multi-AZ FSx for Windows deployments have a standby file server in another AZ with automatic failover."],

["During a regional DR event, an application must reconnect to a promoted database in the DR Region. How can connection changes be minimized?",
 ["Use a Route 53 CNAME (or Global Database writer endpoint) for the database endpoint and update it during failover", "Hard-code the database IP address", "Store the endpoint in the AMI", "Use a NAT gateway"],
 0, "Using a DNS name that can be updated (or Aurora Global Database's global writer endpoint) lets applications reconnect without code changes."],

["Which DR strategies keep some infrastructure running at all times in the DR Region? (Choose TWO.)",
 ["Pilot light", "Warm standby", "Backup and restore", "Cold backup on tape", "Manual rebuild from documentation"],
 [0, 1], "Pilot light keeps core data services running, and warm standby runs a scaled-down full environment. Backup and restore keeps only backups."],

["A company's application uses ElastiCache for Redis OSS and needs the cache to be available in a DR Region with fast cross-Region replication. Which feature fits?",
 ["ElastiCache Global Datastore", "Memcached auto discovery", "A single-node cluster", "Daily backups to S3 only"],
 0, "Global Datastore for Redis OSS/Valkey provides cross-Region replication with a secondary cluster that can be promoted."],

["A company needs to restore an RDS database from a backup in another AWS account in case its main account is compromised. What should be done?",
 ["Share or copy encrypted snapshots (with a customer managed KMS key shared to the backup account) to the backup account regularly, or use AWS Backup cross-account copy", "Rely on Multi-AZ", "Keep the snapshots in the same account only", "Use S3 Transfer Acceleration"],
 0, "Copying snapshots to a separate account, with KMS keys that the backup account can use, protects against loss of the main account."],

["Which metric best describes a 99.99% availability target per year?",
 ["About 52 minutes of downtime per year", "About 8.7 hours of downtime per year", "About 5 minutes of downtime per year", "About 3.6 days of downtime per year"],
 0, "99.99% availability allows about 52.6 minutes of downtime per year. 99.9% allows about 8.76 hours, and 99.999% about 5.26 minutes."],

["A company needs to keep weekly backups for 1 year and monthly backups for 7 years, with older backups moved to cheaper storage. How can AWS Backup do this?",
 ["Create a backup plan with multiple rules, each with its own schedule, retention, and transition to cold storage", "Create a lifecycle rule in S3", "Use EBS snapshots manually", "Use DLM only"],
 0, "AWS Backup plans can contain several rules with different frequencies, retention periods, and cold storage transitions."],

["After a Regional outage, a company wants to fail back to the primary Region once it is healthy. What should be part of the DR plan?",
 ["A documented and tested failback procedure, including resynchronizing data from the DR Region to the primary", "Never fail back", "Delete the DR environment immediately", "Restore from tapes"],
 0, "Failback requires replicating changes made in the DR Region back to the primary and switching traffic in a controlled way. It should be tested like failover."]
]);
