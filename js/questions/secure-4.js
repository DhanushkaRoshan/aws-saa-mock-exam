// Domain 1: Design Secure Architectures — VPC and network security
QB.add('Secure', 'SEC', [
["A three-tier application has web servers in public subnets and database servers in private subnets. The database must accept traffic only from the web servers on port 3306. What is the BEST way to configure this?",
 ["Allow port 3306 in the database security group from the web tier's security group ID", "Allow port 3306 from 0.0.0.0/0 in the database security group", "Allow port 3306 in a network ACL from 0.0.0.0/0", "Put the database in a public subnet and use a strong password"],
 0, "Referencing the web tier's security group as the source allows only instances in that group, even as their IP addresses change."],

["Which statements describe security groups correctly? (Choose TWO.)",
 ["Security groups are stateful: return traffic is automatically allowed", "Security groups support allow rules only", "Security groups support explicit deny rules", "Security groups are evaluated in rule number order", "Security groups apply at the subnet level"],
 [0, 1], "Security groups are stateful, work at the instance/ENI level, and support only allow rules. Network ACLs are stateless, work at the subnet level, and support numbered allow and deny rules."],

["A company must block a specific malicious IP address range from reaching any instance in a subnet. What should be used?",
 ["A network ACL deny rule for the IP range on the subnet", "A security group deny rule", "An IAM policy", "A route table blackhole route only"],
 0, "Network ACLs support explicit deny rules at the subnet level. Security groups cannot deny traffic."],

["A network ACL allows inbound HTTPS (443) from 0.0.0.0/0, but clients cannot get responses from the web servers. The security group allows 443 inbound. What is the most likely cause?",
 ["The network ACL outbound rules do not allow ephemeral ports (1024–65535) back to clients", "Security groups are stateless", "The instance has no IAM role", "The route table has no local route"],
 0, "Network ACLs are stateless, so return traffic must be explicitly allowed outbound, usually on ephemeral ports 1024–65535."],

["Instances in a private subnet need to download software updates from the internet, but must not be reachable from the internet. What should be used?",
 ["A NAT gateway in a public subnet with a route from the private subnet", "An internet gateway route in the private subnet", "Elastic IP addresses on each instance", "A VPC peering connection"],
 0, "A NAT gateway lets instances in private subnets start outbound connections to the internet while blocking inbound connections started from the internet."],

["Administrators need shell access to EC2 instances in private subnets. The security team wants no open inbound ports, no bastion hosts, and full session logging. What should be used?",
 ["AWS Systems Manager Session Manager", "A bastion host with SSH open to 0.0.0.0/0", "EC2 Instance Connect with public IPs", "RDP over the internet"],
 0, "Session Manager provides shell access through the SSM agent without inbound ports or bastions, with IAM control and logging to S3 or CloudWatch Logs."],

["A company wants to privately access an internal service in another VPC owned by a SaaS provider, without VPC peering and without exposing traffic to the internet. What should be used?",
 ["AWS PrivateLink (an interface VPC endpoint to the provider's endpoint service)", "A NAT gateway", "A public Network Load Balancer", "An internet gateway"],
 0, "PrivateLink exposes a service behind an NLB as an endpoint service. Consumers create interface endpoints in their VPC and traffic stays on the AWS network, with no overlapping CIDR concerns."],

["Which AWS services support gateway VPC endpoints? (Choose TWO.)",
 ["Amazon S3", "Amazon DynamoDB", "Amazon SQS", "AWS KMS", "Amazon EC2 API"],
 [0, 1], "Gateway endpoints are available only for Amazon S3 and Amazon DynamoDB. Other services use interface endpoints (PrivateLink)."],

["A company needs to analyze traffic that is accepted and rejected by security groups and network ACLs in a VPC to troubleshoot and audit connectivity. What should be enabled?",
 ["VPC Flow Logs", "AWS CloudTrail management events", "Amazon Inspector", "S3 server access logs"],
 0, "VPC Flow Logs capture IP traffic information (source, destination, ports, action ACCEPT/REJECT) for VPCs, subnets, or ENIs."],

["A company needs stateful traffic inspection, intrusion prevention, and domain-name filtering for all traffic leaving its VPCs. Which managed service should be used?",
 ["AWS Network Firewall", "Security groups", "Network ACLs", "AWS Shield Standard"],
 0, "AWS Network Firewall provides stateful inspection, IPS rules (Suricata-compatible), and domain allow/deny lists for VPC traffic."],

["A company wants to stop EC2 instances from resolving and connecting to known malicious domains by filtering DNS queries in the VPC. Which service should be used?",
 ["Amazon Route 53 Resolver DNS Firewall", "AWS WAF", "Amazon GuardDuty", "Amazon Macie"],
 0, "Route 53 Resolver DNS Firewall filters outbound DNS queries from VPCs using domain lists, including AWS managed lists of malicious domains."],

["A company connects 30 VPCs and wants to centrally inspect all traffic between VPCs and to the internet through one inspection VPC with firewalls. Which design fits BEST?",
 ["AWS Transit Gateway with route tables sending traffic through an inspection VPC running AWS Network Firewall", "Full-mesh VPC peering", "An internet gateway in each VPC", "AWS Direct Connect only"],
 0, "Transit Gateway acts as a hub. Its route tables can force inter-VPC and egress traffic through a central inspection VPC (often with appliance mode enabled)."],

["Which statement about VPC peering is correct?",
 ["Peering is not transitive: if A peers with B and B peers with C, A cannot reach C through B", "Peering supports overlapping CIDR blocks", "Peering requires an internet gateway", "Peering traffic always goes over the public internet"],
 0, "VPC peering connections are non-transitive and require non-overlapping CIDRs. Traffic stays on the AWS network."],

["A company wants to share subnets from a central networking account with other accounts in its organization so that application teams can launch resources into them. Which service enables this?",
 ["AWS Resource Access Manager (AWS RAM)", "AWS Organizations SCPs", "VPC peering", "AWS Service Catalog"],
 0, "AWS RAM lets a VPC owner share subnets with other accounts in the organization (VPC sharing). Participants launch resources into the shared subnets."],

["A web application behind an ALB must only accept traffic from the ALB. How should the EC2 security group be configured?",
 ["Allow the application port only from the ALB's security group", "Allow the application port from 0.0.0.0/0", "Allow all traffic from the VPC CIDR", "Allow SSH from anywhere"],
 0, "Referencing the ALB's security group ensures that only the load balancer can reach the instances."],

["A company wants to prevent IPv6-enabled instances in a private subnet from receiving inbound connections from the internet while allowing outbound IPv6 traffic. What should be used?",
 ["An egress-only internet gateway", "A NAT gateway", "A virtual private gateway", "A VPC peering connection"],
 0, "An egress-only internet gateway allows outbound IPv6 traffic and blocks inbound connections started from the internet. NAT gateways are for IPv4 (and NAT64)."],

["A company connects its on-premises data center to AWS over Direct Connect and must encrypt all traffic in transit. Which options meet this requirement? (Choose TWO.)",
 ["Run an AWS Site-to-Site VPN over the Direct Connect public or transit VIF", "Use MACsec on supported dedicated Direct Connect connections", "Enable VPC Flow Logs", "Use a gateway VPC endpoint", "Enable AWS Shield Advanced"],
 [0, 1], "Direct Connect is private but not encrypted by default. IPsec VPN over Direct Connect or MACsec (layer 2 encryption on supported connections) provide encryption."],

["Instances in a private subnet must call the Amazon SQS API without traffic going through a NAT gateway or the internet. What should be created?",
 ["An interface VPC endpoint for Amazon SQS", "A gateway VPC endpoint for SQS", "An internet gateway", "A Direct Connect connection"],
 0, "SQS is reachable privately through an interface endpoint powered by PrivateLink."],

["A company wants to restrict which S3 buckets can be accessed through its S3 gateway endpoint, to prevent data exfiltration to buckets in other accounts. What should be configured?",
 ["A VPC endpoint policy that allows access only to approved buckets", "A security group on the gateway endpoint", "A network ACL on the S3 service", "S3 Transfer Acceleration"],
 0, "VPC endpoint policies limit which resources and actions can be accessed through the endpoint, such as only company-owned buckets."],

["An application runs on EC2 instances in a private subnet behind an internet-facing ALB in public subnets. Which components are required for users on the internet to reach the application? (Choose TWO.)",
 ["An internet gateway attached to the VPC", "A route to the internet gateway in the public subnets' route table", "Public IP addresses on the EC2 instances", "A NAT gateway for inbound traffic", "A VPN connection"],
 [0, 1], "An internet-facing ALB needs public subnets with a route to an internet gateway. The instances can stay private without public IPs."],

["A company wants to monitor VPC traffic for threats such as communication with known command-and-control servers, without deploying agents. Which service should be used?",
 ["Amazon GuardDuty", "AWS Config", "Amazon Inspector", "AWS Trusted Advisor"],
 0, "GuardDuty analyzes VPC Flow Logs, DNS logs, and CloudTrail events with threat intelligence and ML to detect threats, with no agents required."],

["A security team needs to copy and inspect network packets from EC2 instances with an out-of-band intrusion detection appliance. Which feature provides this?",
 ["VPC Traffic Mirroring", "VPC Flow Logs", "CloudTrail data events", "Route 53 query logging"],
 0, "Traffic Mirroring copies packets from ENIs of supported instances and sends them to monitoring appliances for deep packet inspection."],

["A company wants to deploy third-party firewall appliances in a highly available, scalable way and transparently route traffic through them. Which service simplifies this?",
 ["Gateway Load Balancer", "Application Load Balancer", "Classic Load Balancer", "Amazon CloudFront"],
 0, "Gateway Load Balancer distributes traffic to a fleet of virtual appliances using GENEVE encapsulation, with Gateway Load Balancer endpoints in consumer VPCs."],

["A company requires that SSH access to Linux instances be granted using IAM policies, with short-lived keys pushed for each session. Which feature provides this?",
 ["EC2 Instance Connect", "Amazon Inspector", "AWS Shield", "AWS Config"],
 0, "EC2 Instance Connect pushes a one-time SSH public key to the instance metadata, valid for 60 seconds, and access is controlled with IAM. EC2 Instance Connect Endpoint allows this to private instances too."],

["Which is the default behavior of a newly created custom network ACL?",
 ["It denies all inbound and outbound traffic until rules are added", "It allows all traffic", "It allows inbound traffic only", "It copies rules from the default security group"],
 0, "A new custom network ACL denies all traffic by default. The VPC's default network ACL allows all traffic."],

["A company runs an internal API on EC2 instances. Only applications in two other VPCs (in different accounts with overlapping CIDR ranges) should be able to reach it. What is the BEST solution?",
 ["Expose the API through an NLB as a PrivateLink endpoint service and create interface endpoints in the consumer VPCs", "Use VPC peering", "Use Transit Gateway", "Make the API public with an IP allow list"],
 0, "PrivateLink works with overlapping CIDRs, because consumers connect through ENIs in their own VPC, and it exposes only the service, not the whole VPC."],

["A company wants a list of all security groups that allow SSH (port 22) from 0.0.0.0/0 and to be notified automatically. Which service provides this?",
 ["AWS Config with the restricted-ssh managed rule", "Amazon Macie", "AWS Cost Explorer", "AWS DataSync"],
 0, "AWS Config managed rules such as restricted-ssh (incoming-ssh-disabled) detect security groups allowing unrestricted SSH and can trigger notifications or remediation."],

["Which TWO controls help protect an Amazon RDS database from unauthorized network access? (Choose TWO.)",
 ["Place the DB instance in private subnets and set Publicly Accessible to No", "Allow inbound DB traffic only from the application's security group", "Enable automated backups", "Enable Performance Insights", "Use a larger instance class"],
 [0, 1], "Private subnets with no public accessibility and security groups that only allow the application tier are the main network controls for RDS."],

["An organization needs to make sure that DNS queries from its VPCs to on-premises domains are resolved by on-premises DNS servers. What should be configured?",
 ["A Route 53 Resolver outbound endpoint with forwarding rules", "A Route 53 public hosted zone", "A NAT gateway", "An internet gateway"],
 0, "Route 53 Resolver outbound endpoints and forwarding rules send DNS queries for specified domains from the VPC to on-premises DNS resolvers."],

["On-premises servers must resolve names in a Route 53 private hosted zone associated with a VPC. What should be configured?",
 ["A Route 53 Resolver inbound endpoint, with on-premises DNS forwarding to it", "Make the private hosted zone public", "A NAT gateway", "A VPC gateway endpoint"],
 0, "Inbound Resolver endpoints let on-premises DNS servers forward queries into the VPC so they can resolve private hosted zone records."],

["A company must prevent any VPC in its organization from getting an internet gateway, except in a dedicated egress account. What should be used?",
 ["An SCP that denies ec2:AttachInternetGateway and ec2:CreateInternetGateway, with the egress account excluded", "A network ACL in each VPC", "A security group rule", "AWS Shield Advanced"],
 0, "An SCP can prevent creating and attaching internet gateways in member accounts, centralizing internet egress."],

["What is the purpose of a VPC's default security group?",
 ["It is used by instances launched without a specified security group and, by default, allows all traffic from members of the same group and all outbound traffic", "It denies all traffic and cannot be changed", "It is required for internet access", "It applies to subnets automatically"],
 0, "The default security group allows inbound traffic from instances in the same group and all outbound traffic. Best practice is to restrict it and use custom groups."],

["A company wants instances to use IMDSv2 to protect against SSRF attacks that steal role credentials from the metadata service. What should be done? (Choose TWO.)",
 ["Set HttpTokens to required on instances (require IMDSv2)", "Use an SCP or IAM condition (ec2:MetadataHttpTokens) to require IMDSv2 on new instances", "Disable IAM roles on instances", "Open port 80 in security groups", "Use instance store volumes"],
 [0, 1], "IMDSv2 uses session tokens and protects against SSRF. Requiring tokens on instances and enforcing it at launch with policies are recommended."],

["A company needs a fixed, allow-listed set of IP addresses for outbound traffic from private instances to a partner's API. What is the simplest solution?",
 ["Route outbound traffic through a NAT gateway with an Elastic IP and give the partner that IP", "Give each instance an Elastic IP", "Use a gateway VPC endpoint", "Use VPC peering with the partner"],
 0, "All instances sending traffic through a NAT gateway share its Elastic IP addresses, which the partner can allow-list."],

["A company wants to restrict access to an Amazon API Gateway REST API so that it is reachable only from within its VPC. What should be used?",
 ["A private REST API with an interface VPC endpoint for execute-api and a resource policy", "An edge-optimized API with API keys", "A Regional API with CORS", "A public API with a usage plan"],
 0, "Private APIs are only reachable through interface VPC endpoints. A resource policy restricts access to specific endpoints or VPCs."],

["An Amazon RDS for MySQL instance must only accept encrypted connections. What should be configured?",
 ["Set the require_secure_transport parameter to ON in the DB parameter group", "Enable encryption at rest", "Enable Multi-AZ", "Use a gateway endpoint"],
 0, "For RDS for MySQL, require_secure_transport forces TLS connections. (For PostgreSQL, the parameter is rds.force_ssl.) Encryption at rest is separate."],

["An auditor wants to verify which network paths exist from the internet to EC2 instances, without sending traffic. Which tool can analyze reachability?",
 ["Amazon Inspector network reachability findings or VPC Reachability Analyzer / Network Access Analyzer", "AWS Cost Explorer", "Amazon Athena", "S3 Inventory"],
 0, "Reachability Analyzer and Network Access Analyzer analyze configurations to find network paths. Amazon Inspector also reports network reachability findings."],

["A company runs workloads that must not share physical hosts with other AWS customers for compliance reasons. Which options meet this requirement? (Choose TWO.)",
 ["Dedicated Instances", "Dedicated Hosts", "Spot Instances", "Placement groups (cluster)", "Burstable instances"],
 [0, 1], "Dedicated Instances and Dedicated Hosts run on hardware dedicated to a single customer. Dedicated Hosts also give visibility and control over sockets and cores for licensing."],

["A company wants all outbound internet traffic from 50 VPCs to go through a central egress VPC with NAT gateways, to reduce cost and centralize control. Which service connects the VPCs to the egress VPC?",
 ["AWS Transit Gateway", "VPC peering with transitive routing", "Gateway VPC endpoints", "AWS Global Accelerator"],
 0, "Transit Gateway supports centralized egress: spoke VPC routes send 0.0.0.0/0 to the Transit Gateway, which forwards to the egress VPC's NAT gateways. Peering is non-transitive and cannot do this."],

["A company has a legacy application that must be reached on a fixed public IP address that does not change if the instance is stopped and started. What should be used?",
 ["An Elastic IP address", "An auto-assigned public IPv4 address", "A private IP address", "A Route 53 alias to the instance ID"],
 0, "An Elastic IP address is a static public IPv4 address that stays allocated to your account and can be associated with an instance or ENI."],

["Which security layer can block SQL injection and cross-site scripting attacks before requests reach an Application Load Balancer?",
 ["AWS WAF associated with the ALB", "Network ACLs", "Security groups", "VPC Flow Logs"],
 0, "AWS WAF inspects HTTP/S requests and uses managed and custom rules to block SQL injection, XSS, and other web exploits at the ALB, CloudFront, or API Gateway."],

["A financial company wants to make sure EC2 instances in a production VPC can only connect to approved external domains over HTTPS. Which solution is MOST suitable?",
 ["AWS Network Firewall with a stateful domain allow list using TLS SNI inspection", "A security group with domain names", "A network ACL with domain names", "Route tables with domain entries"],
 0, "Security groups and NACLs only support IP-based rules. Network Firewall can allow traffic based on the domain in the TLS SNI or HTTP host header."],

["A company has many accounts and wants to centrally manage security group rules, AWS WAF rules, and Network Firewall policies and apply them to new accounts automatically. Which service should be used?",
 ["AWS Firewall Manager", "AWS Config", "AWS Trusted Advisor", "AWS Service Catalog"],
 0, "Firewall Manager centrally configures and enforces WAF, Shield Advanced, security groups, Network Firewall, and DNS Firewall policies across accounts in an organization."],

["A company runs EC2 instances in a public subnet for a web application. The security team wants to reduce the attack surface. What is the BEST improvement?",
 ["Move instances to private subnets behind an internet-facing load balancer", "Add more instances", "Open all ports to monitor traffic", "Assign Elastic IPs to all instances"],
 0, "Keeping instances in private subnets and exposing only the load balancer reduces direct internet exposure."],

["A company's EC2 instances in a VPC must send logs to Amazon CloudWatch Logs without internet access. What should be created?",
 ["An interface VPC endpoint for CloudWatch Logs", "A gateway endpoint for CloudWatch Logs", "An egress-only internet gateway", "A VPC peering connection to CloudWatch"],
 0, "CloudWatch Logs supports interface VPC endpoints, which provide private connectivity without NAT or internet gateways."],

["Which TWO features help you secure traffic between microservices on Amazon ECS within a VPC? (Choose TWO.)",
 ["Assign a security group to each task with awsvpc network mode", "Use TLS between services, for example with a service mesh or ECS Service Connect with TLS", "Use a public IP for every task", "Disable task IAM roles", "Use one security group allowing all ports for all tasks"],
 [0, 1], "With awsvpc mode, each task has its own ENI and security group for fine-grained network control. TLS adds encryption in transit between services."],

["An application must keep traffic between EC2 instances and DynamoDB private, and also restrict access to only one DynamoDB table. What should be configured? (Choose TWO.)",
 ["A DynamoDB gateway VPC endpoint", "An endpoint policy allowing actions only on the specific table ARN", "A NAT gateway", "A public subnet for the instances", "An internet gateway"],
 [0, 1], "A gateway endpoint keeps traffic private, and an endpoint policy restricts which tables can be accessed through it."]
]);
