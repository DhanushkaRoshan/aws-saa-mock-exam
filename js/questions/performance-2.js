// Domain 3: Design High-Performing Architectures — storage
QB.add('Performance', 'PERF', [
["A database on EC2 needs 40,000 IOPS with sub-millisecond latency and 99.999% durability for its EBS volume. Which volume type should be used?",
 ["Provisioned IOPS SSD (io2 Block Express)", "General Purpose SSD (gp2)", "Throughput Optimized HDD (st1)", "Cold HDD (sc1)"],
 0, "io2 Block Express provides high, consistent IOPS (up to 256,000), sub-millisecond latency, and 99.999% durability for critical databases."],

["A company wants to set IOPS and throughput for an EBS volume independently of its size, at the lowest cost for general workloads. Which volume type should be used?",
 ["gp3", "gp2", "io1", "st1"],
 0, "gp3 provides a baseline of 3,000 IOPS and 125 MiB/s regardless of size, and IOPS and throughput can be provisioned independently. gp2 performance scales with size."],

["A big data application on EC2 reads large log files sequentially and needs high throughput at low cost. Which EBS volume type fits BEST?",
 ["Throughput Optimized HDD (st1)", "Provisioned IOPS SSD (io2)", "gp3", "Cold HDD (sc1)"],
 0, "st1 is low-cost HDD storage designed for frequently accessed, throughput-intensive sequential workloads such as big data and log processing."],

["A company keeps rarely accessed data on block storage and wants the lowest-cost EBS option. Which volume type should be used?",
 ["Cold HDD (sc1)", "st1", "gp3", "io2"],
 0, "sc1 has the lowest cost per GB of EBS volume types and is designed for infrequently accessed, throughput-oriented data."],

["Which EBS volume types can be used as boot volumes? (Choose TWO.)",
 ["gp3", "io2", "st1", "sc1", "Instance store HDD"],
 [0, 1], "SSD-backed volumes (gp2, gp3, io1, io2) can be boot volumes. HDD volumes (st1, sc1) cannot."],

["An EBS-optimized EC2 instance with a gp3 volume provisioned for 16,000 IOPS only reaches 8,000 IOPS. What is the most likely limit?",
 ["The instance type's maximum EBS bandwidth/IOPS", "The volume is encrypted", "The security group", "The AMI"],
 0, "Each instance type has maximum EBS bandwidth and IOPS. A smaller instance can limit the performance of a large volume."],

["A company needs to increase the size and IOPS of a production EBS volume without downtime. What should be used?",
 ["Elastic Volumes (modify the volume)", "Create a new volume and copy data while stopped", "Take a snapshot and restore", "Detach and reattach the volume"],
 0, "Elastic Volumes let you change volume size, type, IOPS, and throughput while the volume is in use."],

["A newly restored EBS volume from a snapshot shows high latency on first access to each block. How can full performance be achieved immediately? (Choose TWO.)",
 ["Enable fast snapshot restore on the snapshot", "Initialize the volume by reading all blocks (for example, with fio or dd) before production use", "Enable encryption", "Use a smaller volume", "Use st1 instead"],
 [0, 1], "Blocks are loaded lazily from S3 on first read. Fast snapshot restore or pre-reading all blocks removes the first-access penalty. (Provisioned volume initialization rate is another option.)"],

["Multiple EC2 instances running Linux need shared file storage with low latency, automatic scaling to petabytes, and pay-per-use. Which service should be used?",
 ["Amazon EFS", "Amazon EBS", "Amazon S3 Glacier", "EC2 instance store"],
 0, "EFS is a managed, elastic NFS file system that grows and shrinks automatically and can be shared by many instances."],

["An application on EFS needs high throughput for short periods that is not tied to the amount of data stored. Which throughput mode should be used?",
 ["Elastic throughput", "Bursting throughput with a small file system", "Provisioned IOPS", "One Zone storage"],
 0, "EFS Elastic throughput scales throughput up and down automatically with the workload and is billed by usage, making it ideal for spiky workloads."],

["A company has a Windows application that needs a shared SMB file system integrated with Active Directory. Which service should be used?",
 ["Amazon FSx for Windows File Server", "Amazon EFS", "Amazon FSx for Lustre", "Amazon S3 File Gateway only"],
 0, "FSx for Windows File Server provides fully managed native Windows file storage over SMB with AD integration, DFS, and NTFS permissions."],

["A company needs a managed file system that supports NFS, SMB, and iSCSI protocols, with snapshots, cloning, and data deduplication, to migrate NetApp workloads. Which service fits?",
 ["Amazon FSx for NetApp ONTAP", "Amazon FSx for Lustre", "Amazon EFS", "Amazon FSx for Windows File Server"],
 0, "FSx for NetApp ONTAP provides managed ONTAP file systems with multi-protocol access and ONTAP data management features."],

["A company is migrating ZFS-based on-premises workloads and needs low-latency NFS storage with snapshots and cloning. Which service fits BEST?",
 ["Amazon FSx for OpenZFS", "Amazon FSx for Windows File Server", "Amazon S3", "Amazon EBS sc1"],
 0, "FSx for OpenZFS provides managed OpenZFS file systems with high performance, snapshots, and clones over NFS."],

["An application uploads 5 GB files to Amazon S3 over unreliable networks. Uploads often fail and must restart. What should be used?",
 ["Multipart upload, which uploads parts in parallel and retries only failed parts", "A single PUT request", "S3 Select", "S3 Inventory"],
 0, "Multipart upload splits large objects into parts that are uploaded in parallel and independently retried. It is recommended for objects over 100 MB and required over 5 GB."],

["What is the largest object that can be uploaded to Amazon S3 in a single PUT operation?",
 ["5 GB", "100 MB", "5 TB", "160 GB"],
 0, "A single PUT can upload up to 5 GB. Larger objects must use multipart upload, which AWS recommends for anything over 100 MB."],

["An application reads only specific byte ranges of very large S3 objects. How can it improve performance?",
 ["Use byte-range fetches with the Range header, in parallel if needed", "Download the whole object every time", "Use S3 Glacier", "Enable versioning"],
 0, "Byte-range fetches retrieve only the needed parts of an object and can be parallelized for higher throughput."],

["A company's users upload files to an S3 bucket in us-east-1 from around the world and report slow uploads. What should be enabled?",
 ["S3 Transfer Acceleration", "S3 Requester Pays", "S3 Object Lock", "S3 Intelligent-Tiering"],
 0, "Transfer Acceleration routes uploads through CloudFront edge locations and the AWS backbone to the bucket, improving long-distance transfer speed."],

["An application stores millions of objects in S3 and makes about 20,000 GET requests per second. How does S3 handle this request rate?",
 ["S3 supports at least 5,500 GET/HEAD requests per second per prefix, so spreading objects across multiple prefixes scales reads", "S3 supports only 100 requests per second per bucket", "S3 requires provisioned throughput", "S3 automatically caches objects at the edge"],
 0, "S3 scales request rates per prefix (3,500 PUT/COPY/POST/DELETE and 5,500 GET/HEAD per second per partitioned prefix). More prefixes give more throughput."],

["An analytics team retrieves only a few columns and rows from large CSV files in S3. Which approach reduces data transferred and speeds up queries for interactive analysis?",
 ["Query the data in place with Amazon Athena (preferably after converting to columnar formats such as Parquet)", "Download all files to EC2 first", "Use S3 Glacier Deep Archive", "Use S3 Transfer Acceleration"],
 0, "Athena queries data in S3 with SQL and only scans needed data. Columnar formats and partitioning reduce the amount scanned. (S3 Select is no longer available to new customers.)"],

["A company needs single-digit millisecond latency for frequently accessed S3 data used by ML training and analytics in one AZ, with very high request rates. Which storage class should be used?",
 ["S3 Express One Zone", "S3 Standard-IA", "S3 Glacier Instant Retrieval", "S3 One Zone-IA"],
 0, "S3 Express One Zone uses directory buckets in a single AZ to deliver consistent single-digit millisecond latency and up to millions of requests per second."],

["Which TWO practices improve S3 performance for high request rates? (Choose TWO.)",
 ["Spread objects across multiple prefixes", "Use parallel requests (multiple connections) for uploads and downloads", "Use a single prefix for all objects and sequential requests", "Enable MFA Delete", "Store all data in Glacier"],
 [0, 1], "Multiple prefixes and parallel connections scale S3 throughput horizontally."],

["A company needs to cache frequently accessed S3 data close to users worldwide to reduce latency for downloads. Which service should be used?",
 ["Amazon CloudFront with the S3 bucket as origin", "S3 Cross-Region Replication to every Region", "AWS Direct Connect", "Amazon EFS"],
 0, "CloudFront caches content at edge locations close to users, reducing latency and load on the origin."],

["An on-premises application needs low-latency access to files stored in S3, with a local cache, using NFS. Which service should be used?",
 ["Amazon S3 File Gateway (AWS Storage Gateway)", "AWS DataSync", "AWS Snowcone", "Amazon EFS"],
 0, "S3 File Gateway presents S3 buckets as NFS or SMB file shares on premises and caches recently used data locally."],

["A company wants Linux EC2 instances to access objects in an S3 bucket as if it were a local file system, for read-heavy workloads, with high throughput. Which tool is designed for this?",
 ["Mountpoint for Amazon S3", "EBS Multi-Attach", "Instance store", "S3 Object Lock"],
 0, "Mountpoint for Amazon S3 is a file client that mounts a bucket as a local file system, optimized for high-throughput reads and sequential writes."],

["An HPC workload needs a scratch file system with the highest throughput for short-term processing, where data durability is not important. Which option should be used?",
 ["FSx for Lustre scratch deployment", "FSx for Lustre persistent deployment", "Amazon EFS Standard", "S3 Glacier"],
 0, "Scratch file systems are designed for temporary storage and short-term processing with high throughput. Data is not replicated."],

["A machine learning team needs to process data in S3 with a POSIX file system, sub-millisecond latency, and automatic import/export to S3. Which service should be used?",
 ["Amazon FSx for Lustre with an S3 data repository association", "Amazon EFS with S3 replication", "Amazon EBS st1", "AWS Storage Gateway Tape Gateway"],
 0, "FSx for Lustre integrates with S3 through data repository associations, presenting objects as files and writing results back to S3."],

["Which statement about EBS and instance store performance is correct?",
 ["Instance store NVMe SSDs can provide very high IOPS with low latency, but data is not persistent", "Instance store data is replicated across AZs", "EBS volumes are always faster than instance store", "Instance store can be detached and reattached to another instance"],
 0, "Instance store is physically attached storage with very high performance but no persistence beyond the instance's life."],

["A company runs a database on EC2 that needs more than 256,000 IOPS. Which approaches can achieve this? (Choose TWO.)",
 ["Stripe multiple io2 volumes together with RAID 0", "Use instance store NVMe volumes on storage optimized instances with application-level replication", "Use a single sc1 volume", "Use st1 volumes", "Use RAID 1 across HDD volumes"],
 [0, 1], "RAID 0 across multiple volumes adds their performance together. Storage optimized instance store can provide millions of IOPS, but data must be protected by replication."],

["A company stores data in S3 and needs to process millions of objects (copy, tag, or invoke Lambda for each) with a single job. Which feature should be used?",
 ["S3 Batch Operations", "S3 Select", "S3 Inventory only", "S3 Transfer Acceleration"],
 0, "S3 Batch Operations performs large-scale actions on billions of objects using a manifest, with progress tracking and reports."],

["A media company edits large video files from many workstations and needs a high-performance shared file system with sub-millisecond latency on AWS. Which option fits BEST?",
 ["Amazon FSx for NetApp ONTAP or FSx for Lustre depending on protocol needs", "Amazon S3 Glacier", "Amazon EBS sc1", "AWS Snowcone"],
 0, "FSx file systems offer high-performance shared storage. ONTAP suits NFS/SMB workloads, and Lustre suits compute-intensive workloads."],

["What is the main difference between EFS Standard and EFS One Zone storage classes?",
 ["One Zone stores data in a single AZ at a lower cost, while Standard stores data across multiple AZs", "One Zone is faster in every case", "Standard is only for Windows", "One Zone supports SMB"],
 0, "EFS One Zone stores data redundantly within a single AZ at lower cost. EFS Standard stores data across multiple AZs."],

["An application performs many small random reads and writes on EFS and needs the lowest latency. Which EFS performance mode should be used?",
 ["General Purpose performance mode", "Max I/O performance mode", "Provisioned throughput with Max I/O", "One Zone-IA"],
 0, "General Purpose mode offers the lowest per-operation latency and is recommended for most workloads. Max I/O is a legacy mode for highly parallel workloads with higher latency."],

["A company's EFS file system holds files that are rarely read after 30 days. How can costs be reduced while keeping files in the same file system?",
 ["Use EFS lifecycle management to move files to EFS Infrequent Access (and Archive) storage classes", "Move the files to EBS", "Delete the files", "Use Max I/O mode"],
 0, "EFS lifecycle policies move files that haven't been accessed for a set time to cheaper IA or Archive storage classes, and back when accessed (with intelligent tiering)."],

["A company wants to transfer data between S3 buckets in different accounts quickly, for 100 TB of data. Which options are suitable? (Choose TWO.)",
 ["S3 Batch Operations with a Copy job (or Batch Replication)", "AWS DataSync between S3 locations", "AWS Snowball", "Downloading to a laptop and uploading again", "S3 Select"],
 [0, 1], "Batch Operations/Batch Replication and DataSync can copy large datasets between buckets within AWS without leaving the AWS network."],

["Which storage option should a company use for a relational database's data files that require persistence after an instance stops and consistent low latency?",
 ["Amazon EBS (gp3 or io2)", "Instance store", "Amazon S3", "Amazon S3 Glacier"],
 0, "EBS provides persistent block storage with low latency for databases. Instance store data is lost when the instance stops."],

["A company uses an EBS gp2 volume of 100 GB and complains about IOPS limits under load. What is the simplest improvement without changing size?",
 ["Change the volume to gp3 and provision the needed IOPS and throughput", "Create a snapshot", "Move to sc1", "Enable encryption"],
 0, "gp2 provides 3 IOPS per GB (300 IOPS baseline for 100 GB, with bursting). gp3 gives 3,000 IOPS baseline and allows provisioning more, independent of size, usually at lower cost."],

["A high-traffic website stores user-generated images in S3. Thumbnails are requested far more than originals. How can latency be reduced for global users?",
 ["Serve images through CloudFront with long cache TTLs for thumbnails", "Store images in EBS", "Use S3 Glacier Instant Retrieval", "Increase the S3 bucket size"],
 0, "CloudFront caches frequently requested images at edge locations close to users."],

["Which feature should be used to share an EBS volume's data with instances in another AZ?",
 ["Create a snapshot and restore a new volume in the other AZ", "Attach the volume directly across AZs", "Use Multi-Attach across AZs", "Use a NAT gateway"],
 0, "EBS volumes are bound to one AZ. Snapshots are used to create volumes in other AZs."],

["A workload has 1,000 EC2 instances reading the same reference files at startup, creating a bottleneck on an NFS server. Which managed option scales throughput with the number of clients?",
 ["Amazon EFS with Elastic throughput (or FSx for Lustre)", "A single EBS volume", "An S3 Glacier vault", "An instance store volume shared over NFS"],
 0, "EFS and FSx for Lustre distribute data and scale throughput for many concurrent clients."],

["A data lake stores raw CSV files in S3, and Athena queries are slow and expensive. Which changes improve performance? (Choose TWO.)",
 ["Convert data to a columnar format such as Apache Parquet or ORC, with compression", "Partition data by commonly filtered columns, such as date", "Store all data in one large CSV file", "Enable S3 Object Lock", "Use S3 Glacier Deep Archive"],
 [0, 1], "Columnar formats and partitioning reduce the amount of data Athena scans, improving speed and lowering cost."],

["A company needs block storage for SAP HANA with very high throughput and IOPS on a single volume. Which EBS option is designed for this?",
 ["io2 Block Express volumes", "st1", "sc1", "gp2 with 100 GB"],
 0, "io2 Block Express supports up to 64 TiB, 256,000 IOPS, and 4,000 MB/s per volume, suitable for large SAP HANA and Oracle workloads."],

["An application must write logs to local disk at high speed and send them to S3 every few minutes. Losing a few minutes of logs on instance failure is acceptable. Which storage is the most cost-effective for the local buffer?",
 ["Instance store (or a small gp3 volume if the instance type has no instance store)", "io2 Block Express", "EFS Max I/O", "FSx for Windows"],
 0, "Instance store, if available, is included in the instance price and gives high performance for temporary buffers."],

["A company stores millions of small files (under 128 KB) in S3 and uses lifecycle rules to transition them to S3 Standard-IA. Costs increased. Why?",
 ["Standard-IA has a minimum billable object size of 128 KB and per-request transition charges", "Standard-IA is more expensive per GB than Standard", "Lifecycle rules are charged per bucket", "Versioning was disabled"],
 0, "Objects smaller than 128 KB are billed as 128 KB in Standard-IA, and lifecycle transitions have per-object request charges, which can outweigh savings for tiny objects."],

["A company needs to move files from on-premises SMB shares into FSx for Windows File Server, keeping file metadata and ACLs, over Direct Connect. Which service should be used?",
 ["AWS DataSync", "AWS Snowball Edge", "S3 Transfer Acceleration", "Amazon Kinesis"],
 0, "DataSync can copy data to FSx for Windows File Server and preserve metadata such as NTFS ACLs and timestamps."],

["An application in a container on Fargate needs more than the default 20 GiB of ephemeral storage. What can be done?",
 ["Increase the task's ephemeral storage up to 200 GiB in the task definition, or mount EFS", "Attach an instance store", "Use S3 as a block device", "It is not possible"],
 0, "Fargate tasks can be configured with up to 200 GiB of ephemeral storage, and EFS can be mounted for shared persistent storage. EBS volumes can also be attached to tasks."],

["Which TWO statements about Amazon S3 consistency are correct? (Choose TWO.)",
 ["S3 provides strong read-after-write consistency for PUTs and DELETEs of objects", "A LIST operation after a successful write includes the new object", "S3 is eventually consistent for new object reads", "Overwrites can return old data for up to 24 hours", "Consistency must be enabled per bucket"],
 [0, 1], "Since December 2020, S3 provides strong read-after-write consistency for all GET, PUT, LIST, and DELETE operations automatically."],

["A company wants to reduce latency for EC2 instances that access an S3 bucket in the same Region. What is the recommendation?",
 ["Keep compute and the bucket in the same Region and use a gateway VPC endpoint; use parallel requests for throughput", "Use S3 Transfer Acceleration for same-Region access", "Use CloudFront for all internal access", "Use VPC peering to S3"],
 0, "Same-Region access through a gateway endpoint gives low latency without NAT. Transfer Acceleration is for long-distance transfers."],

["An application needs file storage that is accessible from both EC2 instances in AWS and on-premises servers over Direct Connect, with NFS. Which option works?",
 ["Amazon EFS mounted from on-premises over Direct Connect or VPN", "EC2 instance store", "Amazon EBS volumes mounted on premises", "S3 Glacier"],
 0, "EFS file systems can be mounted from on-premises servers through Direct Connect or VPN, in addition to EC2 instances."],

["A company wants to improve throughput when downloading a large object from S3 to EC2. Which actions help? (Choose TWO.)",
 ["Use parallel byte-range GET requests", "Use an instance type with higher network bandwidth", "Use a single TCP connection", "Use S3 Glacier Deep Archive", "Use MFA Delete"],
 [0, 1], "Parallel range requests and greater instance network bandwidth increase download throughput. The AWS CRT-based SDK clients do this automatically."]
]);
