// Domain 4: Design Cost-Optimized Architectures — storage
QB.add('Cost', 'COST', [
["A company stores log files in S3 Standard. Logs are accessed often for 30 days, rarely for the next 60 days, and must be kept for 7 years for compliance but almost never read. What is the MOST cost-effective approach?",
 ["Use an S3 lifecycle policy: Standard → Standard-IA after 30 days → Glacier Deep Archive after 90 days, and expire after 7 years", "Keep all logs in S3 Standard", "Move all logs to EBS", "Store logs in S3 One Zone-IA forever"],
 0, "Lifecycle policies automatically move objects to cheaper storage classes as access drops, and expire them when retention ends."],

["A company has data in S3 with unknown or changing access patterns. It wants automatic cost savings without retrieval fees or performance impact. Which storage class should be used?",
 ["S3 Intelligent-Tiering", "S3 Standard-IA", "S3 Glacier Flexible Retrieval", "S3 One Zone-IA"],
 0, "Intelligent-Tiering moves objects between access tiers automatically based on usage, with no retrieval fees, for a small monitoring fee per object."],

["A company stores medical images that are rarely accessed but must be available within milliseconds when requested, a few times a year. Which storage class is MOST cost-effective?",
 ["S3 Glacier Instant Retrieval", "S3 Glacier Deep Archive", "S3 Standard", "S3 Glacier Flexible Retrieval"],
 0, "Glacier Instant Retrieval offers the lowest cost for long-lived, rarely accessed data that still needs millisecond retrieval."],

["A company must archive data for 10 years. Retrieval within 12–48 hours is acceptable. Which storage class has the lowest cost?",
 ["S3 Glacier Deep Archive", "S3 Glacier Instant Retrieval", "S3 Standard-IA", "S3 Intelligent-Tiering Frequent Access tier"],
 0, "Glacier Deep Archive is the lowest-cost S3 storage class, with standard retrieval within 12 hours and bulk within 48 hours."],

["A company archives data that may need to be retrieved in minutes occasionally, and in bulk within 5–12 hours otherwise. Which storage class fits?",
 ["S3 Glacier Flexible Retrieval", "S3 Glacier Deep Archive", "S3 Standard", "S3 One Zone-IA"],
 0, "Glacier Flexible Retrieval offers expedited (1–5 minutes), standard (3–5 hours), and bulk (5–12 hours) retrievals at low cost."],

["Which statements about S3 Standard-IA are correct? (Choose TWO.)",
 ["It has a lower storage price than S3 Standard but charges a per-GB retrieval fee", "It has a minimum storage duration charge of 30 days", "It stores data in a single AZ", "It is the cheapest S3 storage class", "It has no minimum object size billing"],
 [0, 1], "Standard-IA has lower storage costs, retrieval fees, a 30-day minimum duration, and a 128 KB minimum billable object size. It stores data across multiple AZs."],

["A company deletes objects from S3 Glacier Deep Archive after 60 days. Why might costs be higher than expected?",
 ["Glacier Deep Archive has a 180-day minimum storage duration charge", "Deep Archive charges per request only", "Objects in Deep Archive are free", "Deletions are charged per GB"],
 0, "Objects deleted before the minimum storage duration (90 days for Glacier Flexible Retrieval and Instant Retrieval, 180 days for Deep Archive) are charged for the remaining days."],

["A bucket has versioning enabled and storage costs keep growing because old versions are retained. How can costs be controlled?",
 ["Add a lifecycle rule to transition or expire noncurrent versions after a number of days", "Disable versioning and delete the bucket", "Enable Transfer Acceleration", "Use S3 Inventory"],
 0, "Lifecycle rules can expire noncurrent versions or move them to cheaper classes after a set time, while keeping a limited history."],

["A company has many incomplete multipart uploads in S3 that are using storage. What should be done?",
 ["Add a lifecycle rule to abort incomplete multipart uploads after a number of days", "Enable versioning", "Use Transfer Acceleration", "Nothing; they are free"],
 0, "Parts of incomplete multipart uploads are billed as storage. A lifecycle rule can abort them automatically."],

["A company shares a large public dataset in S3 and wants the people who download the data to pay for requests and data transfer. Which feature should be used?",
 ["S3 Requester Pays", "S3 Transfer Acceleration", "S3 Object Lock", "CloudFront signed URLs"],
 0, "With Requester Pays, the requester pays request and data transfer costs, while the bucket owner pays for storage."],

["A company wants to analyze S3 storage access patterns to decide when to move data to Standard-IA. Which feature helps?",
 ["S3 Storage Class Analysis", "S3 Object Lock", "S3 Transfer Acceleration", "S3 Select"],
 0, "Storage Class Analysis monitors access patterns and helps decide when to transition data to Standard-IA."],

["A company uses gp2 EBS volumes for most workloads. What is a simple way to reduce EBS costs without performance loss for most volumes?",
 ["Migrate gp2 volumes to gp3, which costs about 20% less per GB and provides a 3,000 IOPS baseline", "Migrate to io2", "Migrate to instance store", "Increase volume sizes"],
 0, "gp3 is cheaper per GB than gp2 and provides independent IOPS and throughput settings, often at lower total cost."],

["A company has hundreds of unattached EBS volumes left after instances were terminated. What should it do?",
 ["Snapshot the volumes if the data is needed and delete the unattached volumes", "Keep them because unattached volumes are free", "Convert them to io2", "Attach them to new instances"],
 0, "Unattached EBS volumes are still billed. Deleting them (after snapshotting if needed) reduces costs."],

["A company keeps EBS snapshots for compliance for 7 years but rarely restores them. Which feature reduces their storage cost?",
 ["EBS Snapshots Archive", "Fast snapshot restore", "EBS Multi-Attach", "Elastic Volumes"],
 0, "EBS Snapshots Archive is a lower-cost storage tier for rarely accessed snapshots kept for 90 days or longer, with a 24–72 hour restore time."],

["Which TWO actions reduce EBS snapshot costs? (Choose TWO.)",
 ["Delete old snapshots that are no longer needed using Amazon Data Lifecycle Manager or AWS Backup retention", "Archive long-term snapshots in EBS Snapshots Archive", "Take a full copy of the volume every hour", "Enable fast snapshot restore on all snapshots", "Copy every snapshot to all Regions"],
 [0, 1], "Retention policies remove unneeded snapshots, and archiving lowers the cost of long-term ones. Fast snapshot restore and extra copies add cost."],

["A company uses Amazon EFS for shared files. Most files are not accessed after 30 days. How can it cut costs automatically?",
 ["Enable EFS lifecycle management to move files to EFS Infrequent Access and Archive", "Switch to Max I/O mode", "Use Provisioned Throughput", "Move to EBS"],
 0, "EFS lifecycle management moves unused files to IA and Archive storage classes that cost much less per GB."],

["A company needs shared storage for a development environment that can be re-created if an AZ fails. Which EFS option is cheaper?",
 ["EFS One Zone storage classes", "EFS Standard (Regional)", "EFS with Provisioned Throughput", "EFS replication to another Region"],
 0, "EFS One Zone stores data in a single AZ and costs less than Regional storage, which suits non-critical workloads."],

["A company stores backup copies of on-premises data in S3 through Storage Gateway. The backups are rarely read. How can it save money?",
 ["Use lifecycle rules to move backup objects to S3 Glacier classes", "Keep them in S3 Standard", "Use EFS", "Use EBS io2"],
 0, "Archive storage classes greatly reduce costs for rarely accessed backup data."],

["Which S3 storage class should be used for re-creatable, infrequently accessed data where the lowest cost matters more than availability across AZs?",
 ["S3 One Zone-IA", "S3 Standard", "S3 Intelligent-Tiering", "S3 Glacier Instant Retrieval"],
 0, "One Zone-IA costs about 20% less than Standard-IA and stores data in one AZ, so it's best for data that can be re-created."],

["A company stores millions of very small objects (under 128 KB) and wants to reduce cost. Which statement is correct?",
 ["Intelligent-Tiering doesn't auto-tier objects smaller than 128 KB, and IA classes bill them as 128 KB, so S3 Standard or combining small files may be cheaper", "Small objects are always cheaper in Glacier", "IA classes are always cheaper for small objects", "Lifecycle transitions are free for small objects"],
 0, "Small objects carry per-object overheads (minimum billable sizes, transition request fees, and Glacier metadata), so tiering them may cost more. Aggregating small files can help."],

["A company transfers data out of S3 to the internet frequently for global users. How can it reduce data transfer costs?",
 ["Serve the content through CloudFront, which has lower data transfer out rates and no charge for transfer from S3 to CloudFront", "Use S3 Transfer Acceleration", "Use S3 Requester Pays for all users", "Use a NAT gateway"],
 0, "Data transfer from S3 to CloudFront is free, and CloudFront data transfer out is usually cheaper than S3 direct transfer, with caching reducing origin requests."],

["A company wants to reduce costs of its S3 data lake that has Parquet files queried by Athena. Which actions help? (Choose TWO.)",
 ["Compress and partition data to reduce the bytes Athena scans", "Use S3 Intelligent-Tiering for data with changing access patterns", "Store data in uncompressed CSV", "Use S3 Standard for all data forever", "Run SELECT * on full tables"],
 [0, 1], "Athena charges per byte scanned, so compression and partitioning reduce query costs. Intelligent-Tiering lowers storage costs automatically."],

["A company needs to send 500 TB of archive data to AWS once. Its network is slow and costly. What is the most cost-effective approach?",
 ["Use AWS Snowball Edge devices", "Upload over the internet with Transfer Acceleration", "Use a Direct Connect connection for one month", "Use S3 Requester Pays"],
 0, "Snowball Edge offers a fast and cost-effective way to move very large datasets offline."],

["A company runs a file server on EC2 with a large EBS volume for Windows users. Which managed option may reduce cost and management, especially with deduplication?",
 ["Amazon FSx for Windows File Server with data deduplication enabled", "A larger EBS io2 volume", "Instance store", "S3 Glacier"],
 0, "FSx for Windows offers managed storage with data deduplication that can greatly reduce storage needed for general-purpose file shares."],

["A company uses FSx for NetApp ONTAP and wants to reduce storage costs for cold data while keeping it in the same file system. What should it use?",
 ["Capacity pool storage tiering with a tiering policy", "Provisioned IOPS", "More SSD storage", "Multi-AZ deployment"],
 0, "FSx for ONTAP automatically tiers infrequently accessed data from SSD to lower-cost capacity pool storage."],

["Which TWO S3 features help automate cost optimization of storage? (Choose TWO.)",
 ["Lifecycle rules", "S3 Intelligent-Tiering", "S3 Object Lock", "S3 Transfer Acceleration", "MFA Delete"],
 [0, 1], "Lifecycle rules and Intelligent-Tiering both automatically move data to cheaper storage classes."],

["A company stores data in S3 Standard and keeps a replica in another Region for DR. How can it reduce the cost of the replica?",
 ["Store replicas in a cheaper storage class such as S3 Standard-IA or Glacier Instant Retrieval", "Use the same storage class", "Replicate twice", "Use S3 Transfer Acceleration for replication"],
 0, "Replication rules can set a cheaper storage class for replicas, which are rarely read unless there is a disaster."],

["Which costs are associated with S3 Cross-Region Replication? (Choose TWO.)",
 ["Inter-Region data transfer charges for replicated data", "Storage charges in the destination bucket", "No charges because replication is free", "A charge per IAM role", "A charge for each Availability Zone"],
 [0, 1], "CRR incurs inter-Region data transfer and request charges plus storage in the destination. RTC adds extra fees."],

["A company wants to stop paying for old CloudWatch Logs data that is no longer needed. What should be done?",
 ["Set a retention period on log groups (and export to S3 if long-term storage is needed)", "Keep the default 'never expire' setting", "Create more log groups", "Increase log verbosity"],
 0, "CloudWatch Logs keeps data forever by default. Setting retention policies deletes old data, and S3 with lifecycle rules is cheaper for archives."],

["A company has 1 PB of data in S3 Standard; 80% has not been accessed for a year, but it must remain available within minutes if requested. Which option reduces cost the MOST?",
 ["Move the inactive data to S3 Glacier Flexible Retrieval (or Glacier Instant Retrieval if millisecond access is needed)", "Move it to S3 Standard-IA only", "Keep it in S3 Standard", "Delete it"],
 0, "Glacier Flexible Retrieval supports expedited retrievals in minutes at a much lower storage price than Standard or Standard-IA."],

["Which statement about data transfer into AWS is correct?",
 ["Data transfer into AWS from the internet is generally free", "Data transfer into AWS is charged at the highest rate", "Data transfer in is charged only for S3", "Data transfer in is charged per AZ"],
 0, "Inbound data transfer from the internet is generally free. Outbound data transfer and cross-Region or cross-AZ transfer are charged."],

["A company wants to use Intelligent-Tiering but also archive objects that haven't been accessed for 180 days or more. What should it enable?",
 ["The optional Archive Access and Deep Archive Access tiers in Intelligent-Tiering", "S3 Object Lock", "S3 Transfer Acceleration", "Standard-IA lifecycle rules only"],
 0, "Intelligent-Tiering can optionally move objects to Archive Access (90+ days) and Deep Archive Access (180+ days) tiers for more savings."],

["A company stores large ML training datasets in S3 and runs training in the same Region. Why is this cost-effective?",
 ["Data transfer between S3 and EC2 in the same Region is free", "Same-Region data transfer is charged at a premium", "S3 is free when used with EC2", "EC2 is free with S3"],
 0, "Data transfer from S3 to EC2 within the same Region has no charge, so keeping compute near data avoids transfer costs."],

["A company wants a simple way to see which S3 buckets are the largest, how fast they grow, and where lifecycle rules are missing, to find savings. Which tool should it use?",
 ["S3 Storage Lens", "AWS Artifact", "Amazon Detective", "AWS Shield"],
 0, "Storage Lens shows usage and activity metrics and cost optimization recommendations such as missing lifecycle rules or incomplete multipart uploads."],

["A company uses Amazon EBS io2 volumes for a test environment that doesn't need high IOPS. What should it do?",
 ["Change to gp3 volumes using Elastic Volumes", "Increase the IOPS", "Move to instance store", "Add more io2 volumes"],
 0, "io2 is expensive because you pay for provisioned IOPS. gp3 is much cheaper for workloads that don't need high IOPS."],

["A company runs a log analytics workload that writes data sequentially to EBS at high throughput and keeps it for one week. Which volume type minimizes cost?",
 ["st1 (Throughput Optimized HDD)", "io2", "gp3 with maximum IOPS", "sc1 for frequently accessed data"],
 0, "st1 provides high throughput at low cost per GB for frequently accessed, sequential workloads."],

["A company wants to reduce the cost of storing backups made by AWS Backup for EFS and DynamoDB that are kept for years. What should it do?",
 ["Configure lifecycle rules in the backup plan to move recovery points to cold storage", "Keep all backups in warm storage", "Copy backups to every Region", "Increase backup frequency"],
 0, "AWS Backup lifecycle rules move eligible backups to cold storage after a period, reducing long-term costs (minimum 90 days in cold storage)."],

["A media company stores raw video files that must be kept but are almost never accessed after editing. Retrieval within 12 hours is fine. Which is the BEST storage choice?",
 ["S3 Glacier Deep Archive", "EBS sc1", "S3 Standard", "EFS Standard"],
 0, "Glacier Deep Archive is the cheapest storage for long-term retention with retrieval times in hours."],

["Which TWO statements about S3 Glacier Flexible Retrieval retrieval options are correct? (Choose TWO.)",
 ["Bulk retrieval is the lowest-cost option and takes 5–12 hours", "Expedited retrieval typically takes 1–5 minutes", "All retrievals are free and instant", "Standard retrieval takes 2 weeks", "Expedited retrievals cannot be purchased"],
 [0, 1], "Glacier Flexible Retrieval offers bulk (5–12 hours, free), standard (3–5 hours), and expedited (1–5 minutes) retrievals. Provisioned capacity guarantees expedited availability."],

["A company stores daily database dumps of 500 GB in S3 Standard and keeps them for 30 days. Older dumps are deleted. How can it reduce costs?",
 ["Transition dumps older than a few days to S3 Standard-IA or Glacier Instant Retrieval and expire at 30 days, considering minimum duration charges", "Store dumps in DynamoDB", "Keep them forever", "Use EBS snapshots of the dumps"],
 0, "Lifecycle transitions lower storage cost for rarely read dumps. Minimum durations (30 days for Standard-IA, 90 days for Glacier Instant Retrieval) must be considered against the retention period."],

["A company uses an S3 bucket as a temporary staging area. Files are processed within 1 day and are not needed afterward. How can costs be minimized?",
 ["Add a lifecycle expiration rule that deletes objects after 1–2 days", "Transition objects to Glacier Deep Archive", "Enable versioning", "Use Object Lock"],
 0, "Expiring temporary objects automatically avoids paying for data that is no longer needed. Transitioning them would add minimum duration charges."],

["A company uses AWS Storage Gateway File Gateway and pays for S3 requests heavily because applications write many small files. What can reduce request costs?",
 ["Batch or aggregate small files into larger objects before writing", "Use S3 Transfer Acceleration", "Enable versioning", "Use more gateways"],
 0, "Each file written becomes an S3 object, and requests are charged per object. Aggregating files reduces the number of requests."],

["A company needs to store data for analytics with the lowest storage cost and is fine with data in a single AZ, but needs millisecond access. Which S3 option fits?",
 ["S3 One Zone-IA", "S3 Glacier Deep Archive", "S3 Express One Zone for all data regardless of access frequency", "S3 Standard"],
 0, "One Zone-IA gives millisecond access at a lower cost for infrequently accessed data in a single AZ. S3 Express One Zone is for high-performance access at a higher storage price."],

["A company has many EBS-backed AMIs that are no longer used, along with their snapshots. What should it do to reduce costs?",
 ["Deregister unused AMIs and delete their associated snapshots", "Copy the AMIs to other Regions", "Make the AMIs public", "Keep them; AMIs are free"],
 0, "AMIs are backed by EBS snapshots that incur storage charges. Deregistering unused AMIs and deleting snapshots reduces costs."],

["A company uses S3 for user uploads and wants to find out which teams' buckets cost the most. What should it use?",
 ["Cost allocation tags on buckets with AWS Cost Explorer reports", "S3 Object Lock", "VPC Flow Logs", "AWS Shield"],
 0, "Activating cost allocation tags lets Cost Explorer group S3 costs by team or project."],

["A company needs a block storage volume for a cold archive that is accessed a few times per year, and wants the lowest EBS price. Which volume should it choose?",
 ["sc1 (Cold HDD)", "gp3", "io2", "st1"],
 0, "sc1 has the lowest price per GB for EBS and suits infrequently accessed data."],

["A company replicates on-premises file data to AWS for DR with DataSync daily, copying all files each time. How can transfer costs and time be reduced?",
 ["Configure DataSync to transfer only changed data (the default incremental behavior) and use filters", "Copy all data each day", "Use Snowball daily", "Use S3 Transfer Acceleration"],
 0, "DataSync compares source and destination and transfers only data that has changed, reducing time and cost."],

["A company keeps old application versions as large ZIP files in S3 Standard but rarely needs them. They must be retrievable within milliseconds. What is the best storage class?",
 ["S3 Glacier Instant Retrieval", "S3 Glacier Deep Archive", "S3 Standard", "EBS sc1"],
 0, "Glacier Instant Retrieval offers low storage costs for data accessed about once a quarter with millisecond retrieval."],

["A company uses S3 Standard for a static website with 1 TB of images. Traffic is high and global. Which change reduces the total bill the MOST?",
 ["Serve the site through CloudFront to reduce S3 GET requests and data transfer costs", "Move images to Glacier", "Use S3 One Zone-IA for images", "Enable S3 Object Lock"],
 0, "CloudFront caching reduces S3 requests and has cheaper data transfer out, which lowers costs for high-traffic content."],

["Which TWO storage options are billed for provisioned capacity whether or not data is stored? (Choose TWO.)",
 ["Amazon EBS volumes", "Amazon FSx file systems (provisioned storage capacity)", "Amazon S3 Standard", "Amazon EFS (elastic)", "S3 Glacier Deep Archive"],
 [0, 1], "EBS and FSx are billed on provisioned capacity. S3 and elastic EFS are billed on the amount of data stored."],

["A company stores CloudTrail logs in S3 for 10 years for auditing. Logs are queried rarely in the first year and almost never after that. What is a cost-effective approach?",
 ["Lifecycle: S3 Standard-IA after 30 days, Glacier Flexible Retrieval or Deep Archive after 1 year, expire after 10 years", "Keep all logs in CloudWatch Logs forever", "Store logs on EBS volumes", "Use DynamoDB for logs"],
 0, "Tiering logs through cheaper storage classes as they age minimizes storage costs while meeting retention requirements."],

["A company has an S3 bucket with millions of objects in Standard. They want objects moved to Standard-IA after 30 days, but some objects are frequently accessed regardless of age. Which approach avoids retrieval fees for those hot objects?",
 ["Use S3 Intelligent-Tiering instead of a fixed lifecycle transition", "Use a lifecycle rule to Standard-IA for all objects", "Use Glacier Deep Archive", "Use Object Lock"],
 0, "Intelligent-Tiering keeps frequently accessed objects in the Frequent Access tier and moves only cold objects, with no retrieval fees."]
]);
