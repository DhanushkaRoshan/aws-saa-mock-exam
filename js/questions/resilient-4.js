// Domain 2: Design Resilient Architectures — DNS, global routing and serverless resilience
QB.add('Resilient', 'RES', [
["A company runs identical stacks in two Regions and wants Route 53 to send each user to the Region that gives the lowest network latency. Which routing policy should be used?",
 ["Latency-based routing", "Geolocation routing", "Simple routing", "Multivalue answer routing"],
 0, "Latency-based routing returns the record for the Region with the lowest latency for the user, based on AWS measurements."],

["A company must serve users in Germany from the eu-central-1 stack for legal reasons, regardless of latency. Which routing policy should be used?",
 ["Geolocation routing", "Latency-based routing", "Weighted routing", "Failover routing"],
 0, "Geolocation routing answers based on the user's location (continent, country, or US state), which supports content localization and legal restrictions."],

["A company wants to send 10% of traffic to a new version of its application and 90% to the current version using DNS. Which Route 53 routing policy should be used?",
 ["Weighted routing", "Latency-based routing", "Failover routing", "Geolocation routing"],
 0, "Weighted routing distributes traffic across records in proportion to the weights you assign, which is useful for canary releases."],

["A company wants Route 53 to return up to eight healthy IP addresses for a domain, with health checks, so clients can pick one. Which routing policy should be used?",
 ["Multivalue answer routing", "Simple routing", "Weighted routing without health checks", "Failover routing"],
 0, "Multivalue answer routing returns multiple healthy records at random, giving simple DNS-level load distribution with health checks."],

["A company wants to route traffic based on the geographic location of resources and shift traffic between them by using a bias value. Which routing policy supports this?",
 ["Geoproximity routing", "Geolocation routing", "Latency routing", "IP-based routing"],
 0, "Geoproximity routing (with Route 53 traffic flow) routes based on the distance between users and resources and can expand or shrink an area with bias."],

["A company needs the apex of its domain (example.com) to point to an Application Load Balancer. Which Route 53 record should be used?",
 ["An alias record pointing to the ALB", "A CNAME record at the zone apex", "An A record with the ALB's current IP", "An MX record"],
 0, "CNAME records cannot be created at the zone apex. Route 53 alias records can point the apex to AWS resources such as ALBs, CloudFront, and S3 websites, and queries to them are free."],

["Which TWO statements about Route 53 health checks are correct? (Choose TWO.)",
 ["They can monitor an endpoint by IP address or domain name", "They can be based on the state of a CloudWatch alarm", "They can only check resources inside a VPC", "They encrypt traffic to endpoints", "They are only supported with simple routing"],
 [0, 1], "Route 53 health checks can monitor endpoints, other health checks (calculated), or CloudWatch alarms. They are used with failover and other routing policies."],

["A Route 53 health check needs to monitor an application running only in private subnets, which Route 53 health checkers cannot reach. What can be done?",
 ["Create a CloudWatch alarm on a metric for the application and base the health check on the alarm state", "Make the instances public", "Use a NAT gateway for the health checkers", "Use geolocation routing"],
 0, "Route 53 health checkers are on the internet. For private resources, a health check based on a CloudWatch alarm can be used."],

["A company wants to improve availability and performance for a global TCP application with static anycast IP addresses that automatically route to the nearest healthy Regional endpoint. Which service should be used?",
 ["AWS Global Accelerator", "Amazon CloudFront", "Route 53 simple routing", "An Application Load Balancer"],
 0, "Global Accelerator provides two static anycast IPs and routes traffic over the AWS global network to the optimal healthy endpoint, with failover in seconds."],

["What is a key resilience benefit of Global Accelerator compared to DNS-based failover?",
 ["Failover does not depend on DNS caching and TTLs, because clients keep using the same static IP addresses", "It caches content at the edge", "It replaces load balancers", "It stores data in multiple Regions"],
 0, "Because the IPs don't change, Global Accelerator can shift traffic between endpoints quickly without waiting for clients' DNS caches to expire."],

["A company serves a website through CloudFront from an S3 origin in one Region. It wants CloudFront to use a second S3 bucket in another Region if the primary origin returns errors. What should be configured?",
 ["A CloudFront origin group with a primary and secondary origin for failover", "Two separate distributions", "Route 53 latency routing to S3", "S3 Transfer Acceleration"],
 0, "Origin groups fail over to the secondary origin when the primary returns configured HTTP error codes or can't be reached."],

["A company wants a static website to remain available even if the web servers fail. Which approach provides a simple fallback?",
 ["Use Route 53 failover routing to a static 'maintenance' site hosted on S3 (or CloudFront)", "Increase the TTL to one week", "Use a single EC2 instance", "Use geolocation routing"],
 0, "A failover record pointing to a static S3 site provides a fallback page if the primary site becomes unhealthy."],

["A company uses Route 53 failover records with a TTL of 1 day. Failover to the DR site took much longer than expected. What should be changed?",
 ["Lower the TTL of the records (for example, 60 seconds)", "Increase the TTL", "Remove health checks", "Use a CNAME at the apex"],
 0, "Clients and resolvers cache DNS answers for the TTL. Lower TTLs make failover take effect faster. (Alias records use the target's TTL.)"],

["A serverless API built with API Gateway and Lambda receives sudden spikes. Some requests get 429 errors from API Gateway. What is the cause?",
 ["API Gateway throttling limits (account, stage, or method limits) were exceeded", "Lambda memory is too high", "DynamoDB is encrypted", "CloudFront is missing"],
 0, "API Gateway returns 429 Too Many Requests when request rates exceed configured or account throttling limits. Limits can be raised or adjusted per stage and method."],

["A Lambda function is critical and must always be able to scale to at least 100 concurrent executions, even if other functions in the account use a lot of concurrency. What should be configured?",
 ["Reserved concurrency of 100 for the function", "Provisioned concurrency of 0", "A larger memory size", "A dead-letter queue"],
 0, "Reserved concurrency sets aside concurrency for the function from the account pool (and also caps it at that value)."],

["A latency-sensitive Lambda function suffers from cold starts during traffic bursts. What should be configured to keep execution environments initialized?",
 ["Provisioned concurrency", "Reserved concurrency only", "A dead-letter queue", "A larger timeout"],
 0, "Provisioned concurrency keeps a set number of execution environments initialized and ready to respond immediately."],

["An asynchronous Lambda invocation fails after the retries. The company wants to capture failed events with the error details for later processing. What should be configured?",
 ["An on-failure destination (SQS, SNS, EventBridge, Lambda, or S3) or a dead-letter queue", "Provisioned concurrency", "A larger memory size", "Reserved concurrency of 0"],
 0, "Lambda destinations send records of failed (or successful) asynchronous invocations, including error details, to a target. DLQs capture failed events too."],

["Which statements about AWS Lambda resilience are correct? (Choose TWO.)",
 ["Lambda runs functions across multiple AZs in a Region by default", "Asynchronous invocations are retried automatically (twice by default)", "Lambda functions run in a single AZ unless configured", "Lambda never retries failed invocations", "Lambda requires an Auto Scaling group"],
 [0, 1], "Lambda is a Regional service that runs across multiple AZs. Asynchronous invocations are retried up to two times by default."],

["A Lambda function connected to a VPC must be resilient to an AZ failure. How should it be configured?",
 ["Configure subnets in at least two AZs for the function", "Configure one subnet only", "Give the function a public IP", "Use a NAT instance"],
 0, "When attaching Lambda to a VPC, select subnets in multiple AZs so the function can run if one AZ is unavailable."],

["A company uses API Gateway with a Lambda backend that calls a slow third-party service. The API sometimes returns 504 errors. What is the likely cause?",
 ["The integration exceeded the API Gateway integration timeout", "The API key is invalid", "The Lambda function is out of memory only", "CORS is misconfigured"],
 0, "API Gateway returns 504 Gateway Timeout when the backend doesn't respond within the integration timeout (29 seconds by default for REST APIs). Asynchronous patterns help with long tasks."],

["A company needs to process a long-running request (up to 10 minutes) submitted through an API. API Gateway has an integration timeout. What design should be used?",
 ["Accept the request, put a job on SQS or start a Step Functions execution, return a job ID, and let the client poll or receive a callback", "Increase the Lambda timeout to 10 minutes and keep the synchronous call", "Use a CNAME record", "Use CloudFront caching"],
 0, "Asynchronous request-response patterns return immediately with a job ID while the work is done in the background."],

["A company wants a serverless API to keep working if one Region fails. Which design supports this? (Choose TWO.)",
 ["Deploy API Gateway and Lambda in two Regions with custom domain names and Route 53 failover or latency routing", "Use DynamoDB global tables for data", "Use a single Regional API with a longer timeout", "Use a single-AZ RDS instance", "Use edge-optimized APIs only"],
 [0, 1], "Multi-Region API deployments with DNS routing and globally replicated data allow the API to keep serving if one Region fails."],

["What is the default behavior when the account's Lambda concurrency limit is reached for synchronous invocations?",
 ["Additional synchronous invocations are throttled with a 429 error", "Requests are queued for up to 6 hours", "Requests are sent to another Region", "Lambda launches EC2 instances"],
 0, "Synchronous invocations are throttled (TooManyRequestsException). Asynchronous events are queued and retried for up to 6 hours."],

["A company wants a CloudFront distribution to keep serving cached content if the origin is temporarily unavailable. Which behavior helps?",
 ["CloudFront can serve stale objects from cache when the origin returns errors, using stale-if-error or Cache-Control settings", "CloudFront replicates the origin database", "CloudFront automatically creates a new origin", "CloudFront converts errors to 200 OK"],
 0, "With appropriate cache settings (such as stale-if-error), CloudFront can continue serving cached content while the origin is unavailable."],

["Which Route 53 feature lets you create complex routing configurations (for example, failover between latency-based groups) visually and reuse them across hosted zones?",
 ["Traffic flow with traffic policies", "Resolver rules", "DNSSEC", "Private hosted zones"],
 0, "Route 53 traffic flow lets you build and version traffic policies that combine multiple routing types."],

["A company wants Route 53 to consider a Region healthy only if both its ALB and its database health checks pass. What should be used?",
 ["A calculated health check that combines child health checks", "Two separate failover records", "A geolocation record", "DNSSEC signing"],
 0, "Calculated health checks combine the status of multiple health checks with AND/OR logic (minimum number healthy)."],

["Which TWO services provide static IP addresses for an application? (Choose TWO.)",
 ["AWS Global Accelerator", "Network Load Balancer with Elastic IPs", "Application Load Balancer", "Amazon CloudFront", "Amazon API Gateway"],
 [0, 1], "Global Accelerator gives static anycast IPs, and NLBs can have one Elastic IP per AZ. ALB, CloudFront, and API Gateway use DNS names with changing IPs."],

["A company has users in a country where geolocation rules don't match any record. What should be configured so they still get an answer?",
 ["A default geolocation record", "A latency record", "A larger TTL", "A private hosted zone"],
 0, "With geolocation routing, a default record handles queries from locations that don't match any specific record. Without it, Route 53 returns no answer."],

["A company must be able to route DNS traffic during an outage of the Route 53 control plane (for example, to update records). Which design provides control that relies only on the data plane?",
 ["Use pre-created failover records with health checks (or Route 53 ARC routing controls) instead of changing records during an incident", "Edit DNS records manually during the outage", "Use a longer TTL", "Use a third-party domain registrar"],
 0, "Health checks and ARC routing controls work through the Route 53 data plane, which is highly available. Changing records requires the control plane."],

["A company wants to perform blue/green deployments of a web application with the ability to switch all traffic quickly and roll back. Which options can shift traffic? (Choose TWO.)",
 ["Route 53 weighted records between blue and green environments", "ALB weighted target groups in listener rules", "Changing EBS volume types", "S3 lifecycle rules", "CloudTrail trails"],
 [0, 1], "Both DNS weighted routing and ALB weighted target groups support shifting traffic between environments. ALB weights avoid DNS caching delays."],

["A company uses DynamoDB for its serverless application. A sudden spike causes throttling errors on a provisioned table. What can improve resilience to unpredictable spikes? (Choose TWO.)",
 ["Switch the table to on-demand capacity mode", "Enable DynamoDB auto scaling for provisioned capacity", "Reduce the number of partitions", "Disable retries in the SDK", "Use a smaller item size limit"],
 [0, 1], "On-demand mode adapts to traffic instantly, and auto scaling adjusts provisioned capacity. SDK retries with exponential backoff also help."],

["Which client-side technique helps applications deal with transient failures and throttling from AWS services?",
 ["Retries with exponential backoff and jitter", "Immediate infinite retries", "Disabling timeouts", "Sending duplicate requests in parallel to every Region"],
 0, "Exponential backoff with jitter spreads retries over time, avoiding retry storms. AWS SDKs implement this by default."],

["A microservice depends on a downstream service that is failing. Repeated calls are making things worse. Which pattern prevents cascading failures?",
 ["Circuit breaker", "Tight coupling", "Synchronous retries without limits", "Shared database"],
 0, "A circuit breaker stops calls to a failing dependency for a period and fails fast, giving the dependency time to recover."],

["A company has a global user base and wants to cache API responses at edge locations to reduce load on the backend and improve resilience. Which options help? (Choose TWO.)",
 ["Put CloudFront in front of the API with caching policies", "Enable API Gateway stage caching for REST APIs", "Use a larger Lambda timeout", "Add more VPC subnets", "Use S3 Glacier"],
 [0, 1], "CloudFront edge caching and API Gateway caching reduce requests reaching the backend."],

["What is the main difference between Route 53 public hosted zones and private hosted zones?",
 ["Public zones answer queries from the internet; private zones answer queries only from associated VPCs", "Private zones are free and public zones cost money", "Public zones only support A records", "Private zones support only alias records"],
 0, "Private hosted zones are only resolvable within associated VPCs, which is useful for internal service names."],

["A company runs a containerized application on ECS in two Regions. Users should be routed to the healthy Region with the lowest latency. What should be configured?",
 ["Route 53 latency records for each Region's load balancer with health checks (Evaluate Target Health)", "A single ALB serving both Regions", "VPC peering between Regions", "A gateway VPC endpoint"],
 0, "Latency records with health checks route users to the closest healthy Region. Evaluate Target Health uses the alias target's health."],

["Which feature allows an Application Load Balancer to keep working when one of its AZs is impaired?",
 ["ALB nodes run in each enabled AZ, and Route 53 removes the IPs of unhealthy load balancer nodes from DNS", "ALBs run in only one AZ", "ALB uses a single static IP", "ALBs require manual failover"],
 0, "ALBs are deployed across the enabled AZs. If nodes in an AZ become unhealthy, ELB DNS stops returning their IPs."],

["An application uses SQS and Lambda. A downstream database outage lasts 3 hours. Which settings help make sure no messages are lost? (Choose TWO.)",
 ["Set the queue's message retention period longer than the expected outage (up to 14 days)", "Configure a DLQ with an appropriate maxReceiveCount and redrive messages after recovery", "Set retention to 1 minute", "Disable the event source mapping and delete the queue", "Use a visibility timeout of 0"],
 [0, 1], "Long retention keeps messages available until processing succeeds, and a DLQ with redrive allows failed messages to be reprocessed later."],

["A company's web application uses a single Region and needs to survive the failure of that Region with an RTO of 1 hour. Static content is in S3. Which steps are needed? (Choose TWO.)",
 ["Replicate S3 content and data stores to a second Region", "Prepare infrastructure as code and DNS failover to the second Region", "Increase EC2 instance sizes in the primary Region", "Enable Multi-AZ only", "Use longer DNS TTLs"],
 [0, 1], "Regional DR needs replicated data in another Region and the ability to deploy and switch traffic there."],

["Which statement about health checks for Route 53 alias records pointing to AWS resources is correct?",
 ["Setting Evaluate Target Health to Yes lets Route 53 use the health of the target resource (such as an ALB) without a separate health check", "Alias records can never use health checks", "Evaluate Target Health only works for EC2 instances", "Alias records always return all targets"],
 0, "With Evaluate Target Health, Route 53 considers the health of the aliased resource, such as an ELB's healthy targets."],

["A company wants API Gateway to protect its backend from overload by any single client. Which features help? (Choose TWO.)",
 ["Usage plans with per-client throttling and quotas", "Stage-level or method-level throttling settings", "Disabling authorization", "Increasing the integration timeout", "Using a private API only"],
 [0, 1], "Usage plans and stage/method throttling limit request rates per client and overall, protecting backends."],

["A company's application needs to keep serving reads from a Regional cache even if the primary database Region is down. Which pattern is suitable?",
 ["Degrade gracefully: serve cached or read-only data from the surviving Region while writes are paused or queued", "Shut down the whole application", "Return errors for all requests", "Increase TTLs to one year"],
 0, "Graceful degradation keeps core functionality (such as reads) available during partial failures."],

["Which AWS service lets you deploy a CloudFormation stack to multiple accounts and Regions in one operation, useful for DR environments?",
 ["CloudFormation StackSets", "AWS CodeCommit", "AWS Config", "AWS Artifact"],
 0, "StackSets create, update, or delete stacks across multiple accounts and Regions with a single operation."],

["A company wants to make sure that its Amazon API Gateway custom domain keeps the same name when failing over between Regions. What should be done?",
 ["Create the same custom domain name in both Regions (Regional endpoints) and use Route 53 failover or latency records", "Use the default execute-api URL", "Use an edge-optimized API in one Region only", "Use a CNAME to the Lambda function"],
 0, "Regional custom domain names in each Region with Route 53 routing allow clients to use one domain while traffic moves between Regions."],

["A company uses an S3 static website for status updates during outages. Why is this a resilient choice?",
 ["S3 is highly available and durable and does not depend on the company's application servers", "S3 runs inside the company's VPC", "S3 provides database replication", "S3 automatically updates the status"],
 0, "S3 static hosting is separate from the main application infrastructure and is designed for high availability, so it works when the application is down."],

["A company uses an Application Load Balancer with targets in three AZs. One AZ has a network problem that makes requests slow but health checks still pass. What feature can automatically shift traffic away from that AZ?",
 ["Zonal autoshift (Route 53 ARC) for the load balancer", "Sticky sessions", "Cross-zone load balancing disabled", "Increasing health check intervals"],
 0, "Zonal autoshift lets AWS shift traffic away from an AZ when it detects an impairment that could affect customers."],

["A company deploys a new Lambda version and wants to shift traffic gradually (10% for 10 minutes, then 100%) with automatic rollback on errors. Which approach should be used?",
 ["Lambda aliases with weighted traffic shifting through AWS CodeDeploy, with CloudWatch alarms for rollback", "Delete the old version immediately", "Use a new function name for each release", "Use reserved concurrency"],
 0, "CodeDeploy supports canary and linear deployments for Lambda by shifting alias weights, with alarm-based automatic rollback."],

["What is the purpose of DNS failover with an 'active-passive' configuration in Route 53?",
 ["Traffic goes to the primary resource while it is healthy and to the secondary only when the primary fails", "Traffic is split evenly", "Traffic goes to the closest Region", "Traffic is sent to all records at once"],
 0, "Active-passive failover uses primary and secondary failover records with health checks."],

["A company wants clients worldwide to upload data to the closest AWS edge location, which then forwards it over the AWS backbone to an ALB in one Region, with automatic failover to a second Region. Which service is designed for this?",
 ["AWS Global Accelerator with endpoint groups in two Regions", "S3 Transfer Acceleration", "Route 53 simple routing", "A NAT gateway"],
 0, "Global Accelerator brings traffic onto the AWS network at the closest edge and routes to healthy endpoint groups, with traffic dials and failover between Regions."],

["Which TWO practices reduce the blast radius of failures in a large workload? (Choose TWO.)",
 ["Cell-based architecture that splits customers into isolated cells", "Deploying changes gradually across AZs and Regions", "Deploying all changes to all Regions at once", "Using a single shared database for every service", "Removing health checks"],
 [0, 1], "Cells isolate failures to a subset of customers, and staggered deployments limit how many resources a bad change can affect."]
]);
