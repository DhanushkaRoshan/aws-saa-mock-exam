// Domain 3: Design High-Performing Architectures — compute
QB.add('Performance', 'PERF', [
["A company runs a high-performance computing (HPC) application that needs the lowest possible network latency and highest throughput between EC2 instances. Which placement strategy should be used?",
 ["Cluster placement group in a single AZ", "Spread placement group", "Partition placement group across AZs", "No placement group, spread across Regions"],
 0, "Cluster placement groups pack instances close together in one AZ for low-latency, high-throughput networking, which suits tightly coupled HPC workloads."],

["A company runs a small number of critical instances and wants to make sure each one is on distinct underlying hardware to reduce correlated failures. Which placement strategy should be used?",
 ["Spread placement group", "Cluster placement group", "Partition placement group with one partition", "Dedicated Host"],
 0, "Spread placement groups place each instance on distinct racks (up to 7 running instances per AZ per group)."],

["A company runs a large distributed database such as Cassandra or HDFS on hundreds of EC2 instances and wants groups of instances isolated on separate racks, with topology visibility. Which placement strategy should be used?",
 ["Partition placement group", "Cluster placement group", "Spread placement group", "Default placement"],
 0, "Partition placement groups divide instances into partitions on separate racks, and applications can see which partition each instance is in."],

["A tightly coupled HPC application uses MPI and needs OS-bypass networking for very low latency between nodes. What should be used?",
 ["Elastic Fabric Adapter (EFA) on supported instances in a cluster placement group", "Elastic Network Adapter only", "A NAT gateway", "A spread placement group"],
 0, "EFA provides OS-bypass capabilities for MPI and NCCL workloads, giving lower and more consistent latency than TCP."],

["Which EC2 instance family is BEST suited for in-memory databases and real-time big data analytics requiring large amounts of RAM?",
 ["Memory optimized (R, X families)", "Compute optimized (C family)", "Storage optimized (I family)", "Burstable (T family)"],
 0, "Memory optimized instances such as R and X offer high memory-to-vCPU ratios for in-memory workloads."],

["A company runs batch jobs for video encoding and scientific modeling that need high CPU performance. Which instance family fits BEST?",
 ["Compute optimized (C family)", "Memory optimized (R family)", "Burstable (T family)", "Storage optimized (D family)"],
 0, "Compute optimized instances offer a high vCPU-to-memory ratio and high-performance processors for compute-bound work."],

["A NoSQL database on EC2 requires very high random I/O with low latency on local NVMe storage. Which instance family should be used?",
 ["Storage optimized (I family)", "General purpose (M family)", "Burstable (T family)", "Compute optimized (C family)"],
 0, "Storage optimized I-family instances provide high-IOPS local NVMe SSD instance storage."],

["A company trains deep learning models and needs GPU acceleration. Which instance families are designed for this? (Choose TWO.)",
 ["P family (for example, P5)", "Trn family (AWS Trainium)", "T family", "R family", "D family"],
 [0, 1], "P instances (NVIDIA GPUs) and Trn instances (AWS Trainium) are accelerated computing instances for ML training. Inf instances are optimized for inference."],

["A web server has low average CPU usage with occasional short spikes. The company wants the lowest-cost instance that can handle the spikes. Which instance family fits?",
 ["Burstable performance instances (T family)", "Compute optimized (C family)", "Memory optimized (X family)", "Accelerated computing (P family)"],
 0, "T instances provide a baseline CPU level with the ability to burst using CPU credits, which is cost-effective for variable, low-average workloads."],

["A T3 instance's application becomes slow every afternoon. The CPUCreditBalance metric drops to zero. What is happening?",
 ["The instance has used its CPU credits and is throttled to baseline (in standard mode)", "The EBS volume is full", "The instance is in a placement group", "The security group is blocking traffic"],
 0, "When a burstable instance in standard mode runs out of CPU credits, its CPU is limited to the baseline. Unlimited mode or a non-burstable instance avoids this."],

["A company wants better price performance for its Linux-based web applications and containers on EC2. Which instance processors should it consider?",
 ["AWS Graviton (Arm-based) instances", "Only x86 instances with the oldest generation", "Instances with GPUs", "Mac instances"],
 0, "Graviton-based instances offer up to 40% better price performance than comparable x86 instances for many workloads."],

["A Lambda function processes images and takes too long. The function uses 128 MB of memory. What change is MOST likely to improve performance?",
 ["Increase the memory setting, which also increases the CPU allocated", "Decrease the timeout", "Add a dead-letter queue", "Use reserved concurrency of 1"],
 0, "Lambda allocates CPU in proportion to memory. More memory (up to 10,240 MB) gives more CPU and can shorten execution time."],

["What is the maximum execution time for a single AWS Lambda invocation?",
 ["15 minutes", "5 minutes", "1 hour", "24 hours"],
 0, "Lambda functions can run for up to 900 seconds (15 minutes). Longer tasks should use Step Functions, ECS/Fargate, or Batch."],

["A company has a Java-based Lambda function with slow cold starts. Which feature reduces startup latency for Java (and Python and .NET) functions at low cost?",
 ["Lambda SnapStart", "Reserved concurrency", "A larger timeout", "Dead-letter queues"],
 0, "SnapStart caches a snapshot of the initialized execution environment and resumes from it, reducing cold start latency."],

["A company has a web application whose traffic varies a lot during the day. It wants the Auto Scaling group to anticipate daily patterns using machine learning. Which feature should be used?",
 ["Predictive scaling", "Simple scaling", "Manual scaling", "Scheduled scaling only"],
 0, "Predictive scaling analyzes historical load to forecast demand and schedules capacity ahead of expected changes."],

["A step scaling policy adds 1 instance when CPU > 60% and 3 instances when CPU > 85%. What advantage does step scaling have over simple scaling?",
 ["It responds with different scaling amounts based on the size of the alarm breach and continues to respond while a scaling activity is in progress", "It does not need CloudWatch alarms", "It scales only on a schedule", "It works without an Auto Scaling group"],
 0, "Step scaling adjusts capacity by different amounts depending on how far the metric is from the threshold, and it can keep responding to alarms during scaling."],

["A company needs to run containerized batch jobs that require GPUs and large numbers of instances only for a few hours a week. Which service is BEST suited?",
 ["AWS Batch with GPU-enabled compute environments", "AWS Lambda", "AWS App Runner", "Amazon Lightsail"],
 0, "AWS Batch schedules jobs and provisions the right compute, including GPU instances and Spot, then scales down when done."],

["Which TWO features improve EC2 network performance? (Choose TWO.)",
 ["Enhanced networking with the Elastic Network Adapter (ENA)", "Choosing larger or network-optimized instance sizes (for example, 'n' variants)", "Using a NAT instance", "Assigning more Elastic IPs", "Using magnetic EBS volumes"],
 [0, 1], "Enhanced networking (ENA, SR-IOV) and larger or network-optimized instances provide higher bandwidth and packets per second with lower latency."],

["A company has an application that cannot be easily changed and needs more performance. The instance's CPU is at 100%. What is the simplest way to improve performance?",
 ["Scale vertically by changing to a larger instance type", "Add more EBS volumes", "Add an internet gateway", "Use a smaller instance"],
 0, "If the application cannot scale horizontally, moving to a larger instance type (vertical scaling) gives more CPU and memory."],

["Which statement about horizontal scaling is correct?",
 ["It adds more instances to share the load and works best with stateless applications", "It means changing to a larger instance size", "It requires downtime for each change", "It cannot be automated"],
 0, "Horizontal scaling adds or removes instances, usually behind a load balancer with Auto Scaling. Stateless design makes it easy."],

["A company wants to choose the right instance types and sizes based on actual utilization and get recommendations for EC2, EBS, and Lambda. Which service should be used?",
 ["AWS Compute Optimizer", "AWS Artifact", "Amazon Inspector", "AWS Shield"],
 0, "Compute Optimizer analyzes utilization metrics and recommends optimal resource configurations for EC2, Auto Scaling groups, EBS, Lambda, ECS on Fargate, and RDS."],

["An application needs to process HTTP requests with predictable traffic and runs for long periods. The team wants full control of the OS and runtime. Which compute option fits?",
 ["Amazon EC2", "AWS Lambda", "AWS Fargate", "AWS App Runner"],
 0, "EC2 gives full control over the operating system, runtime, and configuration for long-running workloads."],

["A company wants to run event-driven code that responds to S3 uploads and finishes in a few seconds, paying only when the code runs. Which compute service fits BEST?",
 ["AWS Lambda", "Amazon EC2 On-Demand", "Amazon EKS", "Amazon EMR"],
 0, "Lambda runs code in response to events, scales automatically, and bills per request and duration."],

["A company's Lambda function needs a large ML model (8 GB) loaded at startup. Which options support this? (Choose TWO.)",
 ["Package the function as a container image (up to 10 GB)", "Mount an Amazon EFS file system to the function", "Store the model in an environment variable", "Use the default 512 MB /tmp only", "Embed the model in the function's layer limit of 250 MB"],
 [0, 1], "Container images up to 10 GB and EFS mounts allow large dependencies. Ephemeral storage can also be configured up to 10 GB."],

["Which Lambda setting allows a function to use up to 10 GB of temporary local disk space during execution?",
 ["Ephemeral storage (/tmp) configuration", "Reserved concurrency", "Provisioned concurrency", "Function URL"],
 0, "Lambda ephemeral storage can be configured from 512 MB up to 10,240 MB."],

["A company's application on EC2 needs consistent high network bandwidth between two instances in the same AZ. Which configuration achieves the highest single-flow bandwidth?",
 ["Place both instances in a cluster placement group", "Place them in different Regions", "Use a NAT gateway between them", "Use public IP addresses"],
 0, "Within a cluster placement group, instances can achieve higher per-flow bandwidth (up to 10 Gbps single flow) and lower latency."],

["A company has a containerized microservices application that needs service discovery and traffic management between services on ECS. Which feature helps?",
 ["Amazon ECS Service Connect (or AWS Cloud Map)", "Amazon S3", "AWS Shield", "AWS Artifact"],
 0, "ECS Service Connect provides service discovery, load balancing, and traffic metrics between ECS services. Cloud Map offers DNS- and API-based discovery."],

["Which EC2 feature allows saving the RAM state to the EBS root volume when stopping, so that applications resume quickly with warm caches?",
 ["EC2 hibernation", "Instance store", "EC2 automatic recovery", "Detailed monitoring"],
 0, "Hibernation saves in-memory state to the encrypted EBS root volume and restores it on start, so applications resume faster."],

["A company runs Windows workloads that need very high single-thread performance for licensing reasons, with fewer vCPUs. Which EC2 feature helps reduce vCPU count while keeping memory?",
 ["Optimize CPUs (specify the number of cores and threads per core)", "Burstable unlimited mode", "Elastic Inference", "Spot Instances"],
 0, "Optimize CPUs lets you choose the number of CPU cores and threads per core at launch, which helps with per-core licensing."],

["A company needs to run applications that require macOS for building iOS apps on AWS. Which option should be used?",
 ["EC2 Mac instances on Dedicated Hosts", "AWS Lambda", "AWS Fargate", "Amazon WorkSpaces Linux"],
 0, "EC2 Mac instances run on dedicated Mac hardware (Dedicated Hosts) for building and testing Apple platform applications."],

["A company wants to scale ECS service tasks automatically based on the average CPU of the service. Which feature should be used?",
 ["ECS Service Auto Scaling with a target tracking policy (Application Auto Scaling)", "EC2 Auto Scaling scheduled actions only", "Route 53 health checks", "Lambda reserved concurrency"],
 0, "ECS Service Auto Scaling uses Application Auto Scaling to adjust the desired task count based on metrics such as CPU or memory."],

["An application running on EKS needs nodes to be added quickly with the right instance types when pods are pending, and unused nodes to be removed. Which tool is designed for this?",
 ["Karpenter (or Cluster Autoscaler)", "AWS Config", "Amazon Inspector", "CloudFormation drift detection"],
 0, "Karpenter provisions right-sized nodes quickly based on pending pod requirements and consolidates underused nodes. Cluster Autoscaler works with node groups."],

["A data processing job must process 10 TB of logs daily using Apache Spark. The company wants a managed big data platform. Which service should be used?",
 ["Amazon EMR (or EMR Serverless)", "AWS Lambda", "Amazon Lightsail", "Amazon RDS"],
 0, "Amazon EMR runs big data frameworks such as Spark, Hive, and Presto on managed clusters, on EKS, or serverless."],

["Which TWO factors should be considered when choosing between Lambda and containers on Fargate for a new service? (Choose TWO.)",
 ["Execution duration (Lambda max is 15 minutes)", "Need for long-running processes or specific runtimes and OS-level dependencies", "The color of the console", "The number of IAM users", "The S3 storage class"],
 [0, 1], "Lambda suits short, event-driven tasks. Containers suit long-running services or workloads needing custom environments."],

["A company runs a web application on EC2 behind an ALB. Response times increase as load grows, even though CPU stays low. Database queries are fast. Monitoring shows that instances reach their network throughput limit. What should be done?",
 ["Choose instance types with higher network bandwidth or scale out horizontally", "Add more EBS volumes", "Decrease the number of instances", "Use T2 instances"],
 0, "If network bandwidth is the bottleneck, use network-optimized or larger instances, or add more instances to share traffic."],

["A company wants an Auto Scaling group to use any instance type that meets its vCPU and memory requirements, so it can access more Spot capacity. Which feature should be used?",
 ["Attribute-based instance type selection", "A launch configuration with one instance type", "A cluster placement group", "Dedicated Hosts"],
 0, "Attribute-based instance type selection lets you specify requirements (vCPU, memory, and more), and EC2 chooses matching instance types, including new ones."],

["A company has a monolithic application on one large EC2 instance. To improve scalability, what architectural change is recommended?",
 ["Decompose the application into services that scale independently, behind load balancers or queues", "Use an even larger instance", "Move the instance into a cluster placement group", "Add more EBS volumes"],
 0, "Breaking a monolith into independently scalable components allows each part to scale with its own demand."],

["Which service lets a company run a containerized or code-based web app with built-in autoscaling and load balancing using the EC2 platform, while still allowing access to the underlying instances?",
 ["AWS Elastic Beanstalk", "AWS Fargate", "AWS Lambda", "Amazon S3"],
 0, "Elastic Beanstalk deploys and manages applications on EC2 with load balancing and Auto Scaling, while leaving the resources accessible."],

["A company processes real-time video analytics at its retail stores with low latency, using AWS services locally. Which option fits?",
 ["AWS Outposts or AWS IoT Greengrass on local devices", "Amazon S3 Glacier", "AWS Snowmobile", "Amazon Redshift"],
 0, "Outposts and Greengrass bring AWS compute to on-premises locations for low-latency local processing."],

["A game company needs single-digit millisecond latency to players in a large city where there is no AWS Region. Which option should be used?",
 ["AWS Local Zones", "A different AWS Region far away", "S3 Transfer Acceleration", "AWS Snowcone"],
 0, "Local Zones place compute, storage, and selected services close to large population centers for single-digit millisecond latency."],

["An application for 5G mobile devices needs ultra-low latency by running compute inside telecom providers' networks. Which AWS offering is designed for this?",
 ["AWS Wavelength", "AWS Local Zones", "Amazon CloudFront", "AWS Direct Connect"],
 0, "Wavelength Zones embed AWS compute and storage in telecom 5G networks for ultra-low latency to mobile devices."],

["A company wants to process uploaded files with Lambda as soon as they arrive. Throughput is low but bursts up to 5,000 files at once. Which Lambda behavior is relevant?",
 ["Lambda scales concurrency automatically, up to the account's concurrency limit and scaling rate", "Lambda processes events one at a time", "Lambda needs an Auto Scaling group", "Lambda can only run 10 concurrent functions"],
 0, "Lambda scales by adding execution environments, up to 1,000 new environments every 10 seconds per function, within the account concurrency limit (1,000 by default, can be raised)."],

["Which TWO actions can reduce Lambda cold start latency? (Choose TWO.)",
 ["Use provisioned concurrency", "Keep the deployment package small and initialize SDK clients outside the handler", "Increase the function timeout", "Add a dead-letter queue", "Use VPC peering"],
 [0, 1], "Provisioned concurrency keeps environments warm, and smaller packages and efficient initialization shorten cold starts."],

["A company has a CPU-intensive workload that runs 24/7 on x86 instances. It wants to improve price performance without code changes, and the software supports Arm. What should it do?",
 ["Move to Graviton-based instances (for example, C7g)", "Move to T2 instances", "Use Dedicated Hosts", "Use instance store only"],
 0, "Graviton instances provide better price performance for Arm-compatible workloads."],

["A company needs a managed service to run Apache Airflow workflows for its data pipelines. Which service should be used?",
 ["Amazon Managed Workflows for Apache Airflow (MWAA)", "AWS Step Functions Express", "Amazon SQS", "AWS Glue DataBrew"],
 0, "Amazon MWAA runs managed Apache Airflow environments for orchestrating data workflows."],

["A company runs a simple website and small database for a startup and wants predictable monthly pricing with bundled compute, storage, and data transfer. Which service fits?",
 ["Amazon Lightsail", "Amazon EKS", "AWS Outposts", "Amazon EMR"],
 0, "Lightsail offers simple virtual private servers, databases, and containers with predictable bundled pricing for small workloads."],

["An application needs very fast access to data shared by many EC2 instances in an HPC cluster, with hundreds of GB/s of throughput, and the data source is in S3. Which service should be used?",
 ["Amazon FSx for Lustre linked to the S3 bucket", "Amazon EFS One Zone", "Amazon S3 Glacier", "EBS gp2"],
 0, "FSx for Lustre provides high-performance parallel file storage and can be linked to S3 to load and write back data."],

["Which statement about EC2 instance sizes in the same family (for example, m7i.large vs m7i.4xlarge) is correct?",
 ["Larger sizes provide proportionally more vCPU and memory and usually more network and EBS bandwidth", "All sizes have the same network bandwidth", "Larger sizes have less memory", "Sizes affect only storage"],
 0, "Within a family, larger sizes scale vCPU and memory and usually provide higher network and EBS bandwidth."],

["A company wants to run thousands of parallel simulations with flexible start times at the lowest cost. Interruptions are acceptable. Which purchasing option and service fit BEST?",
 ["AWS Batch using Spot Instances", "On-Demand Instances in a cluster placement group", "Dedicated Hosts", "Reserved Instances for a 3-year term"],
 0, "Spot Instances offer large discounts for interruption-tolerant work, and AWS Batch manages queueing, retries, and scaling."],

["A company's application tier scales on CPU, but scaling is too slow for sudden traffic jumps. Which changes make scaling faster? (Choose TWO.)",
 ["Use a pre-baked AMI with software installed instead of installing at boot", "Use warm pools or predictive scaling", "Use a longer cooldown", "Use a larger health check grace period than needed", "Disable detailed monitoring"],
 [0, 1], "Golden AMIs reduce boot time, and warm pools or predictive scaling add capacity before or faster than demand. Detailed (1-minute) monitoring also helps."]
]);
