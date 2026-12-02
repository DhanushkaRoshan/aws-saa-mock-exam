// Domain 3: Design High-Performing Architectures — networking, content delivery and edge
QB.add('Performance', 'PERF', [
["A company serves static and dynamic content to users worldwide from an origin in us-east-1. Users far away report slow page loads. What is the MOST effective way to improve performance?",
 ["Use Amazon CloudFront in front of the origin", "Move the origin to a larger instance", "Add more Availability Zones", "Use a Network Load Balancer"],
 0, "CloudFront caches content at edge locations close to users and speeds up dynamic content by using the AWS backbone and persistent connections to the origin."],

["A CloudFront distribution has a low cache hit ratio because URLs include many different query string parameters, cookies, and headers that the origin does not use. What should be changed?",
 ["Use a cache policy that includes only the query strings, headers, and cookies needed in the cache key", "Forward all headers to the origin", "Disable caching", "Use a shorter TTL"],
 0, "Including unnecessary values in the cache key creates many cache variants. A focused cache policy improves the hit ratio. Origin request policies can forward values to the origin without adding them to the cache key."],

["A company updated files at the origin, but CloudFront keeps serving old versions until the TTL expires. What are the options to serve new content quickly? (Choose TWO.)",
 ["Create a CloudFront invalidation for the changed paths", "Use versioned file names (for example, app.v2.js)", "Restart the CloudFront distribution", "Delete the S3 bucket", "Increase the TTL"],
 [0, 1], "Invalidations remove objects from edge caches, and versioned file names make clients request new objects. Versioning is cheaper and more controllable for frequent updates."],

["To reduce load on its origin, a company wants an extra caching layer between CloudFront edge locations and the origin. Which feature should be enabled?",
 ["CloudFront Origin Shield", "Field-level encryption", "Geo restriction", "Signed cookies"],
 0, "Origin Shield is an additional centralized caching layer that increases cache hit ratio and reduces the number of requests to the origin."],

["A company has a global user base for a non-HTTP TCP application. It needs consistent low latency by routing users onto the AWS network as close to them as possible. Which service should be used?",
 ["AWS Global Accelerator", "Amazon CloudFront", "S3 Transfer Acceleration", "Route 53 simple routing"],
 0, "Global Accelerator routes TCP and UDP traffic from the nearest edge location over the AWS global network to Regional endpoints, improving latency and jitter."],

["Which statements correctly compare CloudFront and Global Accelerator? (Choose TWO.)",
 ["CloudFront caches content at the edge for HTTP(S) workloads", "Global Accelerator does not cache content and supports TCP and UDP traffic", "Global Accelerator caches static files", "CloudFront provides two static anycast IP addresses by default", "Both are only for S3 origins"],
 [0, 1], "CloudFront is a CDN with caching for HTTP(S). Global Accelerator improves network paths for TCP/UDP using static anycast IPs, without caching."],

["A company needs to transfer large amounts of data between its data center and AWS with consistent network performance and lower data transfer costs than the internet. What should be used?",
 ["AWS Direct Connect", "AWS Site-to-Site VPN over the internet", "S3 Transfer Acceleration", "Amazon CloudFront"],
 0, "Direct Connect provides a dedicated private connection with consistent bandwidth and latency, and lower data transfer out rates."],

["A company needs a 50 Mbps connection from its office to AWS through an AWS Direct Connect Partner. What type of connection should it order?",
 ["A hosted connection", "A dedicated 100 Gbps connection", "A Site-to-Site VPN", "A Transit Gateway peering attachment"],
 0, "Hosted connections from Direct Connect Partners are available in smaller capacities (from 50 Mbps). Dedicated connections are 1, 10, 100, or 400 Gbps."],

["Which Direct Connect virtual interface (VIF) type should be used to access public AWS services, such as Amazon S3 public endpoints, over Direct Connect?",
 ["Public VIF", "Private VIF", "Transit VIF", "Hosted VIF to a VPC"],
 0, "A public VIF reaches AWS public service endpoints. Private VIFs connect to VPCs through a virtual private gateway or Direct Connect gateway, and transit VIFs connect to Transit Gateways."],

["A company wants to increase the throughput of its Site-to-Site VPN beyond the limit of a single tunnel (about 1.25 Gbps). What can be done?",
 ["Use Transit Gateway with multiple VPN connections and ECMP routing (or large-bandwidth tunnels)", "Use a larger EC2 instance", "Increase the VPC CIDR", "Use a NAT gateway"],
 0, "Transit Gateway supports equal-cost multi-path (ECMP) across multiple VPN tunnels to increase aggregate throughput. Larger-bandwidth tunnel options are also available."],

["A company connects 200 VPCs and on-premises networks. VPC peering is becoming unmanageable. Which service simplifies connectivity at scale?",
 ["AWS Transit Gateway", "More VPC peering connections", "NAT gateways", "Internet gateways"],
 0, "Transit Gateway is a hub that connects thousands of VPCs and on-premises networks, replacing a complex mesh of peering connections."],

["Two VPCs in the same Region need low-latency, high-bandwidth connectivity, with no bandwidth bottleneck and no extra per-GB processing charges for the connection itself. Which option fits BEST?",
 ["VPC peering", "Transit Gateway", "Site-to-Site VPN", "Internet gateway with public IPs"],
 0, "VPC peering has no single point of failure or bandwidth bottleneck and no hourly or processing charge (only standard data transfer charges). Transit Gateway adds processing charges."],

["A company's application uses an API Gateway REST API with clients worldwide. Which endpoint type routes requests through CloudFront edge locations for lower latency for geographically distributed clients?",
 ["Edge-optimized endpoint", "Regional endpoint", "Private endpoint", "VPC link"],
 0, "Edge-optimized APIs route requests through CloudFront points of presence. Regional endpoints are best when clients are in the same Region or when using your own CloudFront distribution."],

["An application running on EC2 instances in a private subnet downloads large amounts of data from S3, and NAT gateway data processing costs and throughput limits are a concern. What should be done?",
 ["Add an S3 gateway VPC endpoint", "Add a second NAT gateway in the same AZ", "Move the instances to a public subnet", "Use S3 Transfer Acceleration"],
 0, "A gateway endpoint routes S3 traffic directly without the NAT gateway, removing NAT processing charges and its throughput limits."],

["A company needs the lowest possible latency between its application servers and its Amazon RDS database. Where should the database be placed?",
 ["In the same Region and preferably the same AZ as the application servers that use it most", "In a different Region", "Behind CloudFront", "On premises"],
 0, "Placing compute and data close together minimizes network latency. Multi-AZ standbys add resilience, while the primary should be near the main application tier."],

["A company runs latency-sensitive trading software and wants the lowest network jitter between instances. Which options help? (Choose TWO.)",
 ["Use a cluster placement group", "Use instance types with enhanced networking (ENA Express or EFA)", "Spread instances across Regions", "Use a NAT gateway between instances", "Use public IP addresses for communication"],
 [0, 1], "Cluster placement groups and enhanced networking reduce latency and jitter between instances."],

["A video streaming company wants to deliver live and on-demand video with low latency worldwide. Which service should be used to distribute the video segments?",
 ["Amazon CloudFront", "Amazon S3 Transfer Acceleration", "AWS Direct Connect", "Amazon SQS"],
 0, "CloudFront is designed for video streaming delivery at scale with edge caching, and it integrates with AWS Elemental Media Services."],

["Which feature allows CloudFront to run code close to viewers to personalize content, perform A/B testing, or rewrite URLs, without going to the origin?",
 ["CloudFront Functions or Lambda@Edge", "Origin access control", "Field-level encryption", "Origin groups"],
 0, "Edge compute functions run at CloudFront locations to manipulate requests and responses with low latency."],

["A company serves dynamic API responses that cannot be cached. Would CloudFront still help performance?",
 ["Yes, CloudFront can speed up dynamic content using persistent connections, TLS termination at the edge, and the AWS backbone network", "No, CloudFront only works for static content", "Only if the API is on S3", "Only for UDP traffic"],
 0, "Even for uncacheable content, CloudFront reduces latency through optimized network paths, connection reuse, and edge TLS termination."],

["A company uses Route 53 latency routing for an application in three Regions. A user in Asia is always routed to the Tokyo Region. Why?",
 ["Route 53 measured lower latency from the user's network to the Tokyo Region", "Tokyo has the most instances", "Geolocation rules were applied", "Tokyo has the lowest cost"],
 0, "Latency-based routing uses latency measurements between user networks and AWS Regions to choose the lowest-latency Region."],

["A company's EC2 instances communicate over the internet between two Regions. It wants better performance and security. What should be used?",
 ["Inter-Region VPC peering or Transit Gateway inter-Region peering (traffic stays on the AWS backbone)", "Public IP addresses with TLS only", "A NAT gateway", "S3 Transfer Acceleration"],
 0, "Inter-Region peering keeps traffic on the AWS global network, encrypted, with better latency and security than the public internet."],

["Which TWO actions reduce latency for users of a global web application? (Choose TWO.)",
 ["Deploy the application in multiple Regions close to users with Route 53 latency routing", "Cache content at the edge with CloudFront", "Use a single AZ far from users", "Increase DNS TTLs to 1 week", "Use a single EC2 instance"],
 [0, 1], "Regional deployments near users and edge caching both reduce round-trip latency."],

["A company needs to connect its VPC to a SaaS provider's service with high performance and private IP connectivity, without exposing its VPC. Which option should be used?",
 ["An interface VPC endpoint (AWS PrivateLink) to the SaaS provider's endpoint service", "VPC peering with the SaaS provider", "An internet gateway", "A public NLB"],
 0, "PrivateLink provides private, scalable connectivity to services in other VPCs without peering or internet exposure."],

["A company wants to accelerate HTTP uploads from global users to an Application Load Balancer in one Region. Which services can help? (Choose TWO.)",
 ["Amazon CloudFront (supports POST/PUT through the edge)", "AWS Global Accelerator", "S3 Glacier", "AWS Snowball", "Amazon Macie"],
 [0, 1], "Both CloudFront and Global Accelerator bring user traffic onto the AWS network at the edge, improving upload performance to Regional endpoints."],

["Which ALB feature improves performance for clients by allowing multiple requests over a single connection and header compression?",
 ["HTTP/2 support (and gRPC)", "Sticky sessions", "Slow start", "Connection draining"],
 0, "ALBs support HTTP/2 from clients, which multiplexes requests over one connection and compresses headers."],

["A company needs a load balancer that preserves client source IP addresses and handles sudden spikes of millions of connections without pre-warming. Which option fits?",
 ["Network Load Balancer", "Classic Load Balancer", "Application Load Balancer", "Gateway Load Balancer"],
 0, "NLBs handle volatile traffic patterns and millions of requests per second with ultra-low latency, preserving the client IP for most target types."],

["A company runs an application that sends large files between EC2 instances in different AZs. Which factor affects performance and cost?",
 ["Inter-AZ latency is slightly higher than within an AZ, and inter-AZ data transfer is charged", "Inter-AZ traffic is free and faster than intra-AZ", "Inter-AZ traffic goes over the internet", "Instances cannot communicate across AZs"],
 0, "Traffic between AZs has low but higher latency than within one AZ and incurs data transfer charges in each direction."],

["A company needs private, high-bandwidth connectivity from on premises to several AWS Regions and wants AWS to route traffic between those Regions over its backbone. Which combination should be used?",
 ["Direct Connect with a Direct Connect gateway and Transit Gateways in each Region (with inter-Region peering)", "Multiple Site-to-Site VPNs over the internet only", "VPC peering to on premises", "CloudFront"],
 0, "A Direct Connect gateway gives access to multiple Regions from one connection, and Transit Gateway peering handles inter-Region traffic on the AWS backbone."],

["A company wants a managed global network to connect its branch offices, data centers, and VPCs with a central policy and dashboard. Which service is designed for this?",
 ["AWS Cloud WAN", "AWS Client VPN", "Amazon CloudFront", "AWS PrivateLink"],
 0, "AWS Cloud WAN builds and manages a global wide area network connecting cloud and on-premises locations with central policies."],

["Which CloudFront setting increases the time content stays in edge caches when the origin does not send Cache-Control headers?",
 ["The default TTL in the cache policy", "The viewer protocol policy", "The price class", "The origin protocol policy"],
 0, "The default TTL applies when the origin doesn't send caching headers. Minimum and maximum TTL bound the values."],

["A company wants to lower CloudFront costs by serving content only from edge locations in North America and Europe, accepting higher latency elsewhere. What should be changed?",
 ["Select a lower price class (for example, Price Class 100)", "Enable Origin Shield", "Use signed URLs", "Disable compression"],
 0, "Price classes limit which edge locations serve content, reducing cost at the expense of latency in excluded areas."],

["Which feature reduces the amount of data transferred to viewers from CloudFront for text-based files such as HTML, CSS, and JavaScript?",
 ["Automatic compression (Gzip and Brotli)", "Field-level encryption", "Geo restriction", "Origin failover"],
 0, "CloudFront can compress text files automatically, which reduces transfer size and speeds up downloads."],

["A company needs to serve a website with very low latency to users in a single country where an AWS Local Zone exists. Which approach fits BEST?",
 ["Run the latency-sensitive tier in the Local Zone and use CloudFront for static assets", "Run everything in a distant Region", "Use Snowball Edge", "Use S3 Glacier"],
 0, "Local Zones place compute close to users for single-digit millisecond latency, and CloudFront handles static content delivery."],

["Which TWO statements about AWS Direct Connect are correct? (Choose TWO.)",
 ["It does not encrypt traffic by default", "It can take weeks to provision a new dedicated connection", "It is always cheaper than a VPN for small amounts of data", "It runs over the public internet", "It is set up instantly in minutes"],
 [0, 1], "Direct Connect is private but unencrypted by default (use VPN or MACsec), and new dedicated connections can take weeks to set up."],

["A company wants instances to send large flows between AZs within a VPC with higher single-flow bandwidth (up to 25 Gbps) and lower tail latency, without code changes. Which feature should be enabled?",
 ["ENA Express on supported instances", "A NAT gateway", "Traffic Mirroring", "A virtual private gateway"],
 0, "ENA Express uses AWS's SRD protocol to increase single-flow bandwidth and reduce tail latency between supported instances."],

["A web application uses an ALB and serves users who often reload the same images. Which change reduces load on the application servers the MOST?",
 ["Serve images from S3 through CloudFront instead of from the EC2 instances", "Increase ALB idle timeout", "Enable sticky sessions", "Add a NAT gateway"],
 0, "Offloading static assets to S3 and CloudFront removes that traffic from the application servers."],

["A company runs an API in API Gateway with Lambda behind it. Most API calls return data that changes once per hour. How can it reduce latency and cost?",
 ["Enable API Gateway response caching or put CloudFront in front with caching", "Increase Lambda memory to 10 GB", "Use provisioned concurrency only", "Switch to a private API"],
 0, "Caching responses at API Gateway or CloudFront avoids invoking Lambda for repeated requests."],

["A company wants to see network latency between its AWS Regions and AZs to choose where to place workloads. Which tool provides this?",
 ["AWS Network Manager Infrastructure Performance", "AWS Trusted Advisor", "Amazon Inspector", "AWS Artifact"],
 0, "Infrastructure Performance in Network Manager shows near real-time and historical latency between Regions and AZs."],

["Which TWO VPC features can limit network performance and should be considered in design? (Choose TWO.)",
 ["NAT gateway bandwidth and connection limits", "Per-instance network bandwidth limits by instance type", "Security groups slow down traffic by 50%", "Route tables limit bandwidth", "Subnets limit throughput to 1 Gbps"],
 [0, 1], "NAT gateways and instance types have bandwidth and connection limits. Security groups and route tables don't throttle bandwidth."],

["A company uses CloudFront for a website and wants dynamic content for logged-in users to bypass the cache while static assets are cached. How should the distribution be configured?",
 ["Use multiple cache behaviors with path patterns, with caching disabled for the dynamic paths", "Disable caching for the entire distribution", "Use one behavior for everything with a long TTL", "Use geo restriction"],
 0, "Cache behaviors apply different caching and origin settings to different path patterns."],

["A company is choosing between a gateway VPC endpoint and an interface VPC endpoint for Amazon S3. Which statements are correct? (Choose TWO.)",
 ["Gateway endpoints have no hourly or data processing charges", "Interface endpoints can be reached from on-premises networks over Direct Connect or VPN", "Gateway endpoints can be reached from on premises", "Interface endpoints are free", "Gateway endpoints use ENIs with private IPs"],
 [0, 1], "Gateway endpoints are free but only usable from within the VPC. Interface endpoints have ENIs with private IPs, cost hourly and per GB, and work from on premises."],

["An application on EC2 needs to transfer 10 TB per day to S3 in the same Region from a private subnet. Which design gives the best throughput at the lowest cost?",
 ["Use an S3 gateway endpoint and parallel multipart uploads", "Route through a NAT gateway", "Use a Site-to-Site VPN", "Use S3 Transfer Acceleration"],
 0, "Gateway endpoints avoid NAT costs and limits, and parallel multipart uploads maximize throughput."],

["Which service lets you deliver content with the lowest latency to users by caching at more than 600 points of presence worldwide?",
 ["Amazon CloudFront", "Amazon Route 53 Resolver", "AWS Direct Connect", "AWS Transit Gateway"],
 0, "CloudFront has hundreds of edge locations and regional edge caches around the world."],

["A company's users connect to a VPC with AWS Client VPN and complain about slow access to internet sites because all traffic goes through the VPN. What can improve performance?",
 ["Enable split-tunnel on the Client VPN endpoint so only VPC traffic uses the VPN", "Add more NAT gateways", "Use a larger VPC CIDR", "Use a gateway endpoint"],
 0, "Split-tunnel sends only traffic for VPC routes through the VPN, while other traffic uses the user's local internet connection."],

["A company has a multi-tier application in a VPC and wants the web tier to call the app tier with the lowest latency and no internet hops. What is the default behavior within a VPC?",
 ["Traffic between subnets in the same VPC uses the local route and stays within the VPC", "Traffic goes through the internet gateway", "Traffic needs a NAT gateway", "Traffic needs VPC peering"],
 0, "All subnets in a VPC can route to each other through the local route, without leaving the VPC."],

["A gaming company needs UDP traffic from players worldwide to reach game servers in several Regions with consistent performance and automatic failover. Which service should be used?",
 ["AWS Global Accelerator with endpoint groups in each Region", "Amazon CloudFront", "Application Load Balancer", "Amazon API Gateway"],
 0, "Global Accelerator supports UDP, routes to the closest healthy endpoint group, and fails over between Regions automatically."],

["Which TWO services can terminate TLS close to end users to reduce connection setup latency? (Choose TWO.)",
 ["Amazon CloudFront", "AWS Global Accelerator (TCP termination at the edge)", "Amazon S3 Glacier", "AWS Backup", "Amazon RDS"],
 [0, 1], "CloudFront terminates TLS at edge locations, and Global Accelerator terminates TCP connections at the edge, reducing round-trip time for connection setup."],

["A company needs to deliver software downloads of several GB to millions of users at launch time without overwhelming its origin. What should be used?",
 ["Amazon CloudFront with the files in S3, optionally with Origin Shield", "A single EC2 instance with a large EBS volume", "S3 Requester Pays without a CDN", "Direct Connect"],
 0, "CloudFront distributes large files from edge caches, and Origin Shield further reduces requests to the S3 origin."]
]);
