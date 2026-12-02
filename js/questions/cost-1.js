// Domain 4: Design Cost-Optimized Architectures — compute purchasing and right-sizing
QB.add('Cost', 'COST', [
["A company runs a steady-state application on EC2 24/7 and expects to keep it for 3 years. It may change instance families and Regions during that time. Which purchase option offers savings with this flexibility?",
 ["Compute Savings Plans", "EC2 Instance Savings Plans", "Standard Reserved Instances", "On-Demand Instances"],
 0, "Compute Savings Plans apply to any instance family, size, OS, tenancy, and Region, and also to Fargate and Lambda, in exchange for a 1- or 3-year spend commitment."],

["A company is certain it will run m7i instances in us-east-1 for 3 years and wants the deepest discount available with a Savings Plan. Which option should it choose?",
 ["EC2 Instance Savings Plan for the m7i family in us-east-1", "Compute Savings Plan", "Spot Instances", "On-Demand Capacity Reservations"],
 0, "EC2 Instance Savings Plans give larger discounts than Compute Savings Plans (up to 72%) in exchange for committing to an instance family in a Region."],

["A company runs fault-tolerant batch processing that can be interrupted and restarted at any time. Which EC2 purchasing option is the MOST cost-effective?",
 ["Spot Instances", "On-Demand Instances", "Reserved Instances", "Dedicated Hosts"],
 0, "Spot Instances use spare EC2 capacity at up to 90% off On-Demand prices and are ideal for interruption-tolerant workloads."],

["A company needs EC2 capacity guaranteed in a specific AZ for a 2-week event, with no long-term commitment. What should it use?",
 ["On-Demand Capacity Reservations", "Spot Instances", "3-year Reserved Instances", "Compute Savings Plans"],
 0, "On-Demand Capacity Reservations reserve capacity in an AZ for any duration and can be canceled at any time. They can be combined with Savings Plans for discounts."],

["A company has a short-term project of 2 months with unpredictable usage that cannot be interrupted. Which pricing model fits BEST?",
 ["On-Demand Instances", "3-year Standard Reserved Instances", "Spot Instances", "Dedicated Hosts with a 3-year reservation"],
 0, "On-Demand has no commitment and suits short-term, unpredictable workloads that must not be interrupted."],

["A company must use existing per-socket software licenses (BYOL) that require visibility into physical cores and sockets. Which EC2 option should be used?",
 ["Dedicated Hosts", "Dedicated Instances", "Spot Instances", "Shared tenancy On-Demand"],
 0, "Dedicated Hosts give visibility into sockets and physical cores and allow host affinity, which supports server-bound software licenses."],

["Which statements about Convertible Reserved Instances are correct? (Choose TWO.)",
 ["They can be exchanged for RIs with different instance families, OS, or tenancy of equal or greater value", "They offer a lower discount than Standard RIs", "They can be sold on the Reserved Instance Marketplace", "They have a higher discount than Standard RIs", "They apply automatically to Lambda"],
 [0, 1], "Convertible RIs offer flexibility to exchange attributes but give smaller discounts than Standard RIs. Only Standard RIs can be sold on the RI Marketplace."],

["A company bought Standard Reserved Instances that it no longer needs because it migrated to containers. What can it do to recover some cost?",
 ["Sell the remaining term on the Reserved Instance Marketplace", "Return the RIs to AWS for a full refund", "Convert them into Savings Plans", "Apply them to S3 storage"],
 0, "Standard RIs can be listed on the Reserved Instance Marketplace to sell the remaining term to other customers."],

["A company has a 3-year Compute Savings Plan commitment of $10/hour, but its usage is only $7/hour. What happens?",
 ["The company still pays the full $10/hour commitment", "AWS refunds the unused $3/hour", "The commitment rolls over to the next month", "The plan is cancelled automatically"],
 0, "Savings Plans are a commitment to a consistent amount of spend per hour. Unused commitment is still charged."],

["A company wants to identify EC2 instances that are oversized based on CPU, memory, and network utilization, with recommended instance types. Which service should be used?",
 ["AWS Compute Optimizer", "AWS Budgets", "AWS Artifact", "Amazon Macie"],
 0, "Compute Optimizer uses ML on CloudWatch metrics to recommend right-sized instances. Memory metrics need the CloudWatch agent."],

["A development environment runs 24/7 but is only used 8 hours a day on weekdays. What is the simplest way to reduce cost?",
 ["Stop the instances outside working hours using a schedule (for example, with Instance Scheduler on AWS or EventBridge Scheduler)", "Buy 3-year Reserved Instances", "Move to Dedicated Hosts", "Use larger instances"],
 0, "Stopping non-production instances when not used avoids paying for idle compute (about 70% savings for this schedule)."],

["A company runs a web application with a predictable baseline of 10 instances and unpredictable peaks of up to 30 instances. What is the MOST cost-effective purchasing strategy?",
 ["Cover the baseline with Savings Plans or Reserved Instances, and use On-Demand or Spot in Auto Scaling for peaks", "Buy Reserved Instances for 30 instances", "Use only On-Demand Instances", "Use Dedicated Hosts for all instances"],
 0, "Committing to steady baseline usage gives large savings, while elastic peaks are covered with On-Demand or Spot."],

["Which EC2 Spot allocation strategy should be used to reduce the chance of interruptions by launching from the pools with the most available capacity?",
 ["price-capacity-optimized (or capacity-optimized)", "lowest-price with one pool", "diversified with one instance type", "On-Demand first"],
 0, "price-capacity-optimized picks pools with the most available capacity and the lowest price, reducing interruptions. It is the recommended strategy."],

["A company runs CI build jobs on EC2 that each last about 20 minutes and can be retried. Which option provides the lowest cost?",
 ["Spot Instances in an Auto Scaling group or EC2 Fleet with multiple instance types", "Dedicated Instances", "Standard Reserved Instances", "On-Demand Capacity Reservations"],
 0, "Short, retryable jobs are a good fit for Spot, especially with diversification across instance types."],

["A company uses Lambda for an API and sees high costs. The functions are configured with 3,008 MB of memory but use only 300 MB and finish quickly. What should be done?",
 ["Right-size the memory setting using tools such as AWS Lambda Power Tuning or Compute Optimizer recommendations", "Increase memory to 10 GB", "Add provisioned concurrency", "Move the function into a VPC"],
 0, "Lambda is billed by memory and duration. Over-allocated memory raises cost. Power tuning finds the best balance of memory and duration."],

["Which TWO services do Compute Savings Plans apply to, in addition to EC2? (Choose TWO.)",
 ["AWS Fargate", "AWS Lambda", "Amazon RDS", "Amazon S3", "Amazon DynamoDB"],
 [0, 1], "Compute Savings Plans cover EC2, Fargate, and Lambda usage. RDS uses Reserved Instances or Database Savings Plans, if available."],

["A company runs Amazon ECS tasks on Fargate for a stateless worker service that can tolerate interruptions. How can it reduce compute cost?",
 ["Use Fargate Spot through a capacity provider strategy", "Use Fargate with more vCPUs", "Use Dedicated Hosts", "Move the tasks to Lambda@Edge"],
 0, "Fargate Spot runs interruption-tolerant tasks at up to 70% off regular Fargate prices."],

["A company wants to save on EC2 costs and its applications run well on Arm. What should it consider?",
 ["Move to AWS Graviton-based instances, which cost less and have better price performance", "Move to Mac instances", "Use larger x86 instances", "Move to Dedicated Hosts"],
 0, "Graviton instances are priced lower than comparable x86 instances and often perform better per dollar."],

["A company has an EC2 instance with average CPU utilization of 5% and low memory use for months. What should a solutions architect recommend?",
 ["Downsize to a smaller instance type or a burstable instance", "Upgrade to a larger instance", "Buy a 3-year RI for the same size", "Add another instance"],
 0, "Right-sizing underutilized instances to smaller or burstable types reduces cost without impacting the workload."],

["A company wants AWS to recommend which Savings Plans to purchase based on its past usage. Where can it find these recommendations?",
 ["AWS Cost Explorer Savings Plans recommendations", "AWS Artifact", "AWS Config", "Amazon Inspector"],
 0, "Cost Explorer analyzes historical usage and recommends Savings Plans commitments with estimated savings."],

["A company's Reserved Instances in a payer account should apply to usage in all linked accounts in its organization. What makes this possible?",
 ["Consolidated billing in AWS Organizations with RI and Savings Plans discount sharing enabled", "Creating RIs in each account separately", "Using IAM roles", "Using VPC peering"],
 0, "With consolidated billing, RI and Savings Plans discounts are shared across accounts in the organization by default."],

["A company has several accounts and wants to reduce costs by combining usage to reach volume pricing tiers (for example, for S3 and data transfer). What should it use?",
 ["Consolidated billing in AWS Organizations", "Separate payment methods per account", "AWS Budgets", "Cost allocation tags"],
 0, "Consolidated billing aggregates usage across accounts, so tiered pricing applies to combined usage."],

["Which statements about Spot Instances are correct? (Choose TWO.)",
 ["AWS can reclaim them with a two-minute warning", "They are suitable for stateless, fault-tolerant, or flexible workloads", "They are guaranteed to run for a full year", "They are best for single-instance production databases", "They cost more than On-Demand"],
 [0, 1], "Spot Instances can be interrupted with a two-minute notice and suit flexible, fault-tolerant workloads."],

["A company runs a large EC2 fleet and wants a single API call to launch a mix of On-Demand and Spot capacity across instance types and AZs to reach a target capacity at the lowest cost. What should be used?",
 ["EC2 Fleet (or an Auto Scaling group with a mixed instances policy)", "A single RunInstances call", "A Dedicated Host", "Lightsail"],
 0, "EC2 Fleet and mixed-instance Auto Scaling groups provision capacity across purchase options and instance types to meet target capacity cost-effectively."],

["A company runs a nightly job that takes 3 hours on one large instance. It could also run on 6 smaller instances in 30 minutes. If the per-hour price scales linearly with size, which is true?",
 ["Both cost about the same in compute, but parallel processing finishes faster", "The single instance is always cheaper", "Parallel processing always costs 6 times more", "Neither option incurs charges"],
 0, "Six instances at one-sixth the size each for 30 minutes cost roughly the same as one large instance for 3 hours, but finish sooner. Elastic parallelism can improve speed at similar cost."],

["A company keeps EC2 instances running to handle rare traffic peaks, but they are idle most of the time. Which approach reduces cost the MOST?",
 ["Use Auto Scaling to add capacity only when needed and scale in when demand drops", "Buy Reserved Instances for peak capacity", "Use Dedicated Hosts", "Increase instance sizes"],
 0, "Auto Scaling matches capacity to demand, so you don't pay for idle peak capacity."],

["A company runs an application on EC2 that is idle for long periods and receives requests in short bursts. It wants to minimize cost and operational effort. Which architecture should be considered?",
 ["Re-architect to AWS Lambda (or Fargate with scale to zero patterns), paying only when requests are processed", "Use larger EC2 instances", "Buy 3-year Reserved Instances", "Use Dedicated Instances"],
 0, "Serverless compute bills only for actual execution time, which is cost-effective for spiky, intermittent workloads."],

["A company needs to choose between a Standard RI and a Compute Savings Plan for a workload that will move from EC2 to Fargate next year. What should it choose?",
 ["Compute Savings Plan, because it also applies to Fargate", "Standard RI, because it applies to Fargate", "EC2 Instance Savings Plan", "No commitment, because no option covers Fargate"],
 0, "Compute Savings Plans apply to EC2, Fargate, and Lambda, so the discount follows the workload as it moves to Fargate."],

["Which payment option for a Reserved Instance or Savings Plan gives the largest discount?",
 ["All Upfront", "Partial Upfront", "No Upfront", "Monthly On-Demand"],
 0, "All Upfront payment gives the biggest discount, followed by Partial Upfront and then No Upfront."],

["A company runs Windows Server and SQL Server on EC2 with license-included pricing and wants to reduce licensing costs. Which actions can help? (Choose TWO.)",
 ["Right-size instances and use Optimize CPUs to reduce vCPU-based licensing", "Consider bringing eligible licenses (BYOL) on Dedicated Hosts", "Use larger instances than needed", "Run SQL Server Enterprise for development", "Turn on detailed monitoring"],
 [0, 1], "Licensing often depends on vCPUs, so right-sizing and Optimize CPUs help. BYOL on Dedicated Hosts can also reduce costs when licenses are available."],

["A company runs Amazon EMR clusters with On-Demand core and task nodes. What change reduces cost the MOST with acceptable risk?",
 ["Use Spot Instances for task nodes and keep core nodes On-Demand", "Use Spot Instances for the primary node", "Use Dedicated Hosts", "Run clusters 24/7"],
 0, "Task nodes don't store HDFS data, so Spot interruptions are less disruptive. The primary and core nodes are more critical."],

["A company runs EKS worker nodes on On-Demand Instances. It wants to reduce costs for its stateless workloads. Which approach should it use?",
 ["Use Spot Instances via Karpenter or managed node groups with diversified instance types", "Use Dedicated Hosts", "Increase node sizes", "Use instance store only"],
 0, "Stateless Kubernetes workloads can run on Spot capacity, diversified across instance types for availability."],

["A company has unused Elastic IP addresses and idle load balancers. What should it do?",
 ["Release unused Elastic IPs and delete idle load balancers, because both incur charges", "Keep them, because they are free", "Attach them to Spot Instances", "Convert them to Reserved Instances"],
 0, "AWS charges for all public IPv4 addresses, including idle Elastic IPs, and for load balancers by the hour. Removing unused resources saves money."],

["A company wants to find idle and underutilized resources such as low-utilization EC2 instances and unattached EBS volumes across accounts. Which tools help? (Choose TWO.)",
 ["AWS Trusted Advisor cost optimization checks", "AWS Compute Optimizer / Cost Optimization Hub", "Amazon Inspector", "AWS Shield", "Amazon Macie"],
 [0, 1], "Trusted Advisor and Cost Optimization Hub (with Compute Optimizer) identify idle and underutilized resources and estimate savings."],

["A company runs a workload on EC2 that needs to complete within 6 hours each day but can start at any time. Which option minimizes cost?",
 ["Spot Instances with checkpoints, possibly with a fallback to On-Demand if capacity is unavailable", "Dedicated Hosts", "3-year Standard RIs", "On-Demand Capacity Reservations 24/7"],
 0, "Flexible start times and checkpointing make the workload suitable for Spot, with On-Demand fallback to meet the deadline."],

["A company runs a Lambda function triggered 50 million times a month, each taking 100 ms. It wants to lower cost. Which change could reduce the per-invocation cost?",
 ["Use the Arm64 (Graviton) architecture for the function", "Increase memory to the maximum", "Add a VPC configuration", "Add provisioned concurrency for all traffic"],
 0, "Lambda functions on Arm64 have a lower price per GB-second than x86 and often perform as well or better."],

["Which TWO factors directly affect the cost of an AWS Lambda function? (Choose TWO.)",
 ["Number of requests", "Duration multiplied by allocated memory (GB-seconds)", "Number of IAM users", "Size of the S3 bucket that triggers it", "Number of Availability Zones in the Region"],
 [0, 1], "Lambda charges for requests and for compute time measured in GB-seconds (plus optional features such as provisioned concurrency and ephemeral storage)."],

["A company has variable usage that may drop in the next year. It wants a discount but limited risk. Which commitment option is MOST appropriate?",
 ["A 1-year No Upfront Compute Savings Plan covering only the certain baseline", "A 3-year All Upfront Standard RI for peak usage", "A 3-year EC2 Instance Savings Plan for all usage", "Dedicated Hosts reserved for 3 years"],
 0, "Committing only to the minimum expected usage for a shorter term with no upfront payment limits the risk of unused commitment."],

["A company wants to stop paying for EC2 instances that developers launch and forget. Which automated control helps?",
 ["Use AWS Budgets actions or a Lambda function triggered by tags/schedules to stop untagged or idle instances", "Turn off CloudTrail", "Use larger instances", "Buy Savings Plans"],
 0, "Budgets actions and automated cleanup based on tags or utilization prevent forgotten resources from running up costs."],

["An Auto Scaling group runs On-Demand instances for a stateless web tier. How can it reduce costs while keeping a baseline of reliability?",
 ["Use a mixed instances policy with an On-Demand base capacity and a percentage of Spot above the base", "Use only Dedicated Hosts", "Set min, max, and desired to the peak value", "Disable scale-in"],
 0, "Mixed instances policies let you keep a reliable On-Demand base and run additional capacity on cheaper Spot Instances."],

["A company runs batch jobs on AWS Batch. How can it lower costs? (Choose TWO.)",
 ["Use Spot compute environments", "Use the SPOT_PRICE_CAPACITY_OPTIMIZED allocation strategy with multiple instance types", "Use Dedicated Hosts", "Keep compute environments at maximum vCPUs always", "Disable job retries"],
 [0, 1], "Spot compute environments with diversified instance types and the price-capacity-optimized strategy reduce cost and interruptions."],

["A company has an application running on a fleet of m5.xlarge instances covered by Regional Reserved Instances. It wants to switch to m5.2xlarge instances. Does the RI discount still apply?",
 ["Yes, partially, because Regional Linux RIs have instance size flexibility within the same family", "No, RIs never apply to different sizes", "Yes, and the RI covers twice the capacity for free", "Only if the instances are in a different Region"],
 0, "Regional RIs for Linux/Unix with default tenancy offer size flexibility within the family. The RI covers part of the larger instance's usage based on normalization factors."],

["Which statement about zonal Reserved Instances is correct?",
 ["They provide a capacity reservation in a specific AZ, but lack instance size flexibility", "They apply to any Region", "They are cheaper than regional RIs", "They apply to Lambda"],
 0, "Zonal RIs reserve capacity in a specific AZ. Regional RIs do not reserve capacity but offer AZ and size flexibility."],

["A company runs its data processing on EC2 instances with large EBS volumes that are only needed during processing. How can it reduce storage costs?",
 ["Delete volumes after processing (or snapshot them) and create new volumes when needed", "Keep volumes attached permanently", "Convert to io2 volumes", "Use larger volumes"],
 0, "EBS volumes are charged for provisioned storage whether used or not. Deleting volumes when not needed avoids those costs."],

["A company wants to estimate the monthly cost of a new architecture before deploying it. Which tool should it use?",
 ["AWS Pricing Calculator", "AWS Cost Explorer", "AWS Budgets", "AWS Cost and Usage Report"],
 0, "AWS Pricing Calculator estimates costs for planned AWS services and architectures before deployment."],

["A company plans a workload that needs 1,000 vCPUs for 2 hours each night. What is the MOST cost-effective approach?",
 ["Use Spot Instances (or AWS Batch with Spot) only during the nightly window", "Reserve 1,000 vCPUs with 3-year RIs", "Run 1,000 vCPUs On-Demand all day", "Buy Dedicated Hosts"],
 0, "For short, scheduled, and interruptible workloads, Spot capacity used only during the window is the cheapest option."],

["A company is migrating an application that runs on a large server and is idle 90% of the time. Which AWS option provides the best cost efficiency?",
 ["Containers on Fargate or Lambda that scale with demand, or a smaller burstable instance", "A large memory-optimized instance running 24/7", "A Dedicated Host", "A 3-year RI for a large instance"],
 0, "Workloads with low average utilization benefit from compute that scales with demand or from burstable instances."],

["What is a benefit of AWS Savings Plans compared with Reserved Instances?",
 ["Savings Plans apply automatically across more usage (instance families, sizes, Regions for Compute SP, plus Fargate and Lambda)", "Savings Plans provide capacity reservations", "Savings Plans can be sold on a marketplace", "Savings Plans have no commitment"],
 0, "Savings Plans are more flexible than RIs and apply automatically to eligible usage, but they don't reserve capacity."],

["A company needs EC2 capacity in a specific AZ for a future event in 3 months, for 5 days, and wants assurance the capacity will be there. Which option should it consider?",
 ["Future-dated On-Demand Capacity Reservations (or EC2 Capacity Blocks for ML for GPU instances)", "Spot Instances", "A Compute Savings Plan", "No action needed"],
 0, "Capacity Reservations can be scheduled for a future date. Capacity Blocks for ML reserve GPU instances for a future time window."],

["A company runs Microsoft SQL Server Enterprise on EC2 for a development environment. How can it reduce cost?",
 ["Use SQL Server Developer edition (free for non-production) or a lower edition for development", "Use Enterprise on larger instances", "Buy more licenses", "Run it 24/7"],
 0, "SQL Server Developer edition is free for non-production use and has Enterprise features, which greatly reduces licensing costs for development."],

["A company wants to identify cost savings opportunities across all accounts in one place, including rightsizing, idle resources, and commitment recommendations, with estimated savings. Which feature fits?",
 ["AWS Cost Optimization Hub", "AWS Artifact", "AWS Health Dashboard", "AWS Config"],
 0, "Cost Optimization Hub consolidates cost optimization recommendations across accounts and Regions and estimates savings."],

["A company runs an internal tool used by 5 people for 1 hour a day on an m5.large instance running 24/7. What is the BEST cost recommendation?",
 ["Move to a serverless or on-demand pattern (for example, Lambda, App Runner, or stop the instance when unused)", "Buy a 3-year RI", "Upgrade to m5.xlarge", "Use Dedicated Instances"],
 0, "Paying for 24 hours to use 1 hour wastes money. Serverless or scheduled stop/start reduces cost dramatically."],

["Which TWO practices help keep EC2 costs under control over time? (Choose TWO.)",
 ["Regularly review utilization and right-size instances", "Use the latest-generation instance types, which often offer better price performance", "Keep all instances running in case they are needed", "Avoid tagging resources", "Use only the largest instance sizes"],
 [0, 1], "Continuous right-sizing and moving to newer generations typically lower costs for the same performance."]
]);
