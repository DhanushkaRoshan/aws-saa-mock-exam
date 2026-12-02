// Domain 1: Design Secure Architectures — edge and application protection
QB.add('Secure', 'SEC', [
["A public web application behind Amazon CloudFront receives a large volume of requests from a small number of IP addresses that try to log in repeatedly. What is the simplest way to limit this?",
 ["Add an AWS WAF rate-based rule to the web ACL associated with CloudFront", "Add a security group rule to CloudFront", "Use a network ACL on the origin", "Enable S3 versioning"],
 0, "WAF rate-based rules count requests per IP (or other keys) over a time window and block or challenge sources that exceed the limit."],

["A company is a frequent target of large DDoS attacks and wants 24/7 access to the AWS Shield Response Team (SRT) and protection against DDoS-related scaling charges. What should it subscribe to?",
 ["AWS Shield Advanced", "AWS Shield Standard", "Amazon GuardDuty", "AWS Firewall Manager only"],
 0, "Shield Advanced adds enhanced detection, SRT support, cost protection for scaling during attacks, and WAF at no extra cost for protected resources. Shield Standard is free and automatic."],

["Which protection is included automatically for all AWS customers at no additional cost?",
 ["AWS Shield Standard against common layer 3 and layer 4 DDoS attacks", "AWS Shield Advanced", "AWS WAF managed rule groups", "Amazon Macie"],
 0, "Shield Standard protects all AWS customers against the most common network and transport layer DDoS attacks at no extra cost."],

["A company must restrict access to its content so that it can be viewed only from specific countries. The content is served through CloudFront. What should be used?",
 ["CloudFront geographic restrictions (or an AWS WAF geo match rule)", "S3 bucket policies with aws:SourceIp", "Route 53 latency routing", "A security group on CloudFront"],
 0, "CloudFront geo restriction allows or blocks viewers by country. WAF geo match rules give more flexible conditions."],

["A subscription video site serves many premium files through CloudFront. Each logged-in user must be able to access all premium files without generating a URL for each file. What should be used?",
 ["CloudFront signed cookies", "CloudFront signed URLs for each file", "S3 presigned URLs", "Public S3 objects"],
 0, "Signed cookies give access to multiple restricted files (for example, all files under a path) without changing URLs. Signed URLs are better for individual files."],

["A company wants a REST API built with Amazon API Gateway to accept only requests from users signed in to its Amazon Cognito user pool. What is the simplest solution?",
 ["Configure a Cognito user pool authorizer on the API", "Use API keys only", "Use IAM users for each customer", "Put the API in a private subnet"],
 0, "API Gateway has a built-in Cognito user pool authorizer that validates JWTs issued by the user pool."],

["An API Gateway API must validate bearer tokens issued by a third-party identity provider using custom logic. Which authorizer type should be used?",
 ["A Lambda authorizer", "A Cognito user pool authorizer", "IAM authorization", "A resource policy only"],
 0, "Lambda authorizers run custom code to validate tokens or request parameters and return an IAM policy for the request. (HTTP APIs also support built-in JWT authorizers for OIDC providers.)"],

["A company offers an API to partners and wants to limit each partner to 1,000 requests per day and throttle bursts. Which API Gateway feature should be used?",
 ["Usage plans with API keys", "Lambda authorizers", "Stage variables", "Mapping templates"],
 0, "Usage plans associate API keys with throttling limits and quotas per client. API keys identify clients but are not a security mechanism on their own."],

["An internal application must call an API Gateway API with AWS credentials so that access is controlled by IAM policies. Which authorization type should be used?",
 ["IAM authorization (Signature Version 4)", "API keys", "Cognito user pools", "No authorization with CORS"],
 0, "IAM authorization requires requests signed with SigV4 and evaluates IAM policies and optional resource policies."],

["A company wants to protect its web application from common threats such as those in the OWASP Top 10 with minimal rule-writing effort. What should it use?",
 ["AWS WAF with AWS Managed Rules rule groups (for example, the Core rule set and SQL database rule set)", "Security groups", "Network ACLs", "Shield Standard"],
 0, "AWS Managed Rules provide preconfigured, maintained rule groups for common vulnerabilities such as SQL injection and XSS."],

["Which resources can AWS WAF be associated with? (Choose TWO.)",
 ["Amazon CloudFront distributions", "Application Load Balancers", "Network Load Balancers", "Amazon EC2 instances directly", "Amazon S3 buckets directly"],
 [0, 1], "WAF can protect CloudFront, ALB, API Gateway REST APIs, AppSync GraphQL APIs, Cognito user pools, App Runner, and Verified Access. It does not attach to NLBs, EC2, or S3 directly."],

["A company's ALB is protected by AWS WAF. Attackers send requests directly to the ALB DNS name, bypassing CloudFront. How can the company make sure all traffic goes through CloudFront? (Choose TWO.)",
 ["Configure CloudFront to add a secret custom header and have the ALB listener rule or WAF allow only requests with that header", "Restrict the ALB security group to the AWS-managed CloudFront origin-facing prefix list", "Remove the ALB's listeners", "Make the ALB internal and keep CloudFront public without VPC origins", "Disable WAF"],
 [0, 1], "A secret header checked at the ALB, plus a security group that only allows CloudFront's origin-facing IP prefix list, stops direct access. (CloudFront VPC origins are another option for private ALBs.)"],

["A company wants to stop bots that scrape its website while allowing good bots such as search engine crawlers. Which feature should be used?",
 ["AWS WAF Bot Control managed rule group", "Shield Standard", "Security groups", "Amazon Inspector"],
 0, "WAF Bot Control detects and manages bot traffic, letting verified bots through while blocking or challenging others."],

["A company wants to add CAPTCHA challenges for suspicious requests to its login page served via CloudFront. What should be used?",
 ["AWS WAF CAPTCHA or Challenge rule actions", "CloudFront signed cookies", "Route 53 health checks", "Cognito identity pools"],
 0, "WAF rules can use CAPTCHA or Challenge actions to verify that requests come from humans or real browsers."],

["A company needs to add MFA and adaptive authentication that blocks sign-ins from suspicious locations for its customer-facing app. Which feature fits?",
 ["Amazon Cognito user pools with threat protection (advanced security features)", "IAM password policy", "AWS IAM Identity Center", "Amazon GuardDuty"],
 0, "Cognito user pools support MFA and threat protection features such as adaptive authentication and compromised-credential checks."],

["A web application uses an Application Load Balancer. The company wants users to authenticate with the corporate OIDC identity provider before reaching the application, with no code changes. What should be configured?",
 ["ALB authenticate-oidc listener rule action", "A NAT gateway", "A security group rule", "Shield Advanced"],
 0, "ALBs can authenticate users through OIDC-compliant IdPs or Cognito user pools in listener rules before forwarding requests to targets."],

["Which TWO statements about AWS Shield Advanced are correct? (Choose TWO.)",
 ["It offers cost protection against scaling charges caused by DDoS attacks on protected resources", "It provides access to the Shield Response Team", "It replaces the need for security groups", "It is free for all accounts", "It encrypts data at rest"],
 [0, 1], "Shield Advanced is a paid service that provides DDoS cost protection, SRT access, and enhanced attack visibility."],

["A company exposes a GraphQL API with AWS AppSync and wants to block requests from specific IP ranges. What should be used?",
 ["Associate an AWS WAF web ACL with the AppSync API", "Use a network ACL on AppSync", "Use a security group on AppSync", "Use Route 53 geolocation routing"],
 0, "AppSync supports AWS WAF web ACLs, which can block IP sets and other patterns."],

["A company runs a game server on EC2 using UDP and wants DDoS protection and global static IP addresses. Which combination is MOST suitable?",
 ["AWS Global Accelerator with AWS Shield Advanced", "Amazon CloudFront with WAF", "An ALB with WAF", "Amazon API Gateway"],
 0, "Global Accelerator supports TCP and UDP with static anycast IPs and is integrated with Shield. CloudFront and ALBs handle HTTP(S), not raw UDP."],

["A company wants to restrict access to an S3-backed CloudFront distribution to employees only, using the corporate IdP, without building a login page. What is the simplest solution?",
 ["Use Lambda@Edge or CloudFront Functions to validate a token issued after authentication with the corporate IdP (for example via Cognito), or front the content with an authenticated ALB", "Make the bucket public", "Use S3 static website hosting", "Use a NAT gateway"],
 0, "CloudFront does not have built-in IdP authentication. Edge functions that check tokens (or signed cookies issued after IdP login) are the common pattern."],

["A company wants to verify that every request to its API Gateway REST API includes a valid request body matching a JSON schema before it reaches the backend Lambda function. What should be used?",
 ["API Gateway request validation with models", "AWS WAF rate-based rules", "Lambda reserved concurrency", "A usage plan"],
 0, "API Gateway can validate request parameters and bodies against JSON schema models and reject invalid requests with a 400 error."],

["An application must use mutual TLS (mTLS) so that only clients with certificates issued by the company's CA can call its API. Which services support mTLS? (Choose TWO.)",
 ["Amazon API Gateway custom domain names", "Application Load Balancer", "Amazon S3 static website endpoints", "AWS Shield Standard", "NAT gateway"],
 [0, 1], "API Gateway custom domains and ALBs (with trust stores) support mutual TLS client authentication."],

["A company wants to allow anonymous guest users of its mobile app to read public data from a DynamoDB table with limited permissions. Which feature supports this?",
 ["Amazon Cognito identity pools with unauthenticated identities", "IAM users for guests", "Cognito user pools only", "API keys with full DynamoDB access"],
 0, "Identity pools can issue temporary AWS credentials for unauthenticated (guest) identities mapped to a restricted IAM role."],

["A company's CloudFront distribution must only serve content over HTTPS. HTTP requests should be redirected. How should the cache behavior be configured?",
 ["Set Viewer Protocol Policy to 'Redirect HTTP to HTTPS'", "Set Origin Protocol Policy to HTTP only", "Enable geo restriction", "Enable field-level encryption"],
 0, "The viewer protocol policy controls how CloudFront handles HTTP and HTTPS requests from viewers. Redirect HTTP to HTTPS enforces TLS."],

["Between CloudFront and a custom origin, traffic must also be encrypted. What should be set?",
 ["Origin Protocol Policy to HTTPS only, with a valid certificate on the origin", "Viewer Protocol Policy to HTTPS only", "Signed URLs", "Geo restriction"],
 0, "The origin protocol policy controls the protocol CloudFront uses to connect to the origin. HTTPS only encrypts the connection to the origin."],

["A company wants to automatically apply AWS WAF rules to all new ALBs created in any account in its organization. Which service should be used?",
 ["AWS Firewall Manager", "AWS Config", "AWS Control Tower", "IAM Access Analyzer"],
 0, "Firewall Manager WAF policies automatically apply web ACLs to in-scope resources, including newly created ones, across accounts."],

["A company needs to protect a web application from layer 7 HTTP flood DDoS attacks. Which combination is BEST?",
 ["Amazon CloudFront in front of the application and AWS WAF rate-based rules, optionally with Shield Advanced", "Network ACLs only", "Security groups only", "A larger EC2 instance"],
 0, "CloudFront absorbs traffic at the edge, WAF rate-based rules mitigate HTTP floods, and Shield Advanced adds automatic layer 7 mitigation."],

["A company uses Cognito user pools for authentication. It needs users to obtain temporary AWS credentials to upload files directly to S3. What should be added?",
 ["A Cognito identity pool configured with the user pool as an identity provider", "IAM users for each Cognito user", "S3 static website hosting", "An API key"],
 0, "Identity pools exchange user pool tokens for temporary AWS credentials with IAM roles."],

["Which statement about API keys in API Gateway is correct?",
 ["API keys identify clients for usage plans but should not be used alone for authorization", "API keys are the most secure way to authorize users", "API keys replace IAM authorization", "API keys encrypt request payloads"],
 0, "AWS recommends against relying on API keys for authentication or authorization. Use IAM, Cognito, or Lambda authorizers."],

["A company wants to log all requests inspected by AWS WAF, including which rules matched, for security analysis. Where can WAF logs be sent? (Choose TWO.)",
 ["Amazon CloudWatch Logs", "Amazon S3", "Amazon RDS", "Amazon SQS", "Amazon ECR"],
 [0, 1], "AWS WAF logging can deliver to CloudWatch Logs, Amazon S3, or Amazon Data Firehose."],

["A company exposes an application to the internet with an NLB. It needs layer 3/4 DDoS protection and detailed attack diagnostics. What should be used?",
 ["AWS Shield Advanced protection on the NLB's Elastic IPs", "AWS WAF on the NLB", "Network ACLs only", "CloudFront signed cookies"],
 0, "Shield Advanced can protect Elastic IPs (for NLBs and EC2), ALBs, CloudFront, Global Accelerator, and Route 53. WAF cannot attach to an NLB."],

["A company needs to make sure that only devices managed by the company and users authenticated with the corporate IdP can reach internal web applications, without a VPN. Which AWS service is designed for this zero-trust access?",
 ["AWS Verified Access", "AWS Client VPN", "AWS Site-to-Site VPN", "Amazon WorkSpaces"],
 0, "AWS Verified Access evaluates user identity and device posture on each request to grant access to corporate applications without a VPN."],

["Remote employees need secure access to resources in a VPC from their laptops using an OpenVPN-based client. Which managed service provides this?",
 ["AWS Client VPN", "AWS Site-to-Site VPN", "AWS Direct Connect", "AWS PrivateLink"],
 0, "AWS Client VPN is a managed, OpenVPN-based client VPN service for users connecting to AWS and on-premises networks."],

["A company wants a CloudFront distribution to block requests that contain SQL injection patterns in the query string and allow all other traffic. What should be configured?",
 ["An AWS WAF web ACL with a SQL injection match rule, associated with the distribution", "A CloudFront geo restriction", "A Lambda authorizer", "An S3 bucket policy"],
 0, "WAF SQL injection match statements inspect parts of the request such as the query string and can block matches."],

["A company hosts an application on Amazon EC2 and needs to inspect requests for known bad inputs. The traffic currently goes directly to an NLB. What change allows the use of AWS WAF?",
 ["Replace the NLB with an ALB (or put CloudFront in front) and attach a WAF web ACL", "Attach WAF to the NLB", "Attach WAF to the EC2 instances", "Use network ACLs"],
 0, "WAF works with ALB, CloudFront, API Gateway, AppSync, and others, not NLB. Switching to an ALB or adding CloudFront enables WAF."],

["Which features help protect against credential stuffing on a sign-in page? (Choose TWO.)",
 ["AWS WAF Fraud Control account takeover prevention (ATP)", "MFA for users", "S3 versioning", "EBS snapshots", "Route 53 weighted routing"],
 [0, 1], "WAF ATP checks login attempts against stolen credentials and anomalous behavior, and MFA limits the impact of stolen passwords."],

["A company stores user-uploaded images in S3 and serves them with CloudFront. It wants to prevent other websites from hotlinking images. Which approach works BEST?",
 ["Use AWS WAF with a rule checking the Referer header, or use signed URLs/cookies", "Enable S3 versioning", "Use Route 53 failover", "Use S3 Intelligent-Tiering"],
 0, "A WAF rule on the Referer header can block requests from other sites. Signed URLs or cookies give stronger control."],

["A company must make sure that its APIs return the security header Strict-Transport-Security on every response served by CloudFront, without changing the origin. What should be used?",
 ["A CloudFront response headers policy", "An S3 bucket policy", "AWS WAF rate-based rule", "A Route 53 alias record"],
 0, "CloudFront response headers policies add headers such as HSTS, X-Content-Type-Options, and CSP to responses."],

["A team wants serverless edge logic to inspect and rewrite viewer requests (such as normalizing headers) with sub-millisecond latency at very high scale. Which feature is the best fit?",
 ["CloudFront Functions", "Lambda@Edge origin response triggers", "AWS Lambda in a VPC", "Amazon EC2"],
 0, "CloudFront Functions are lightweight JavaScript functions for viewer request/response events at very high scale. Lambda@Edge supports longer, more complex logic and origin events."],

["A company needs to make sure that its internet-facing ALBs are always associated with a WAF web ACL, and wants non-compliant ALBs reported. Which service can check this?",
 ["AWS Config managed rule (alb-waf-enabled)", "Amazon Inspector", "AWS X-Ray", "Amazon Detective"],
 0, "AWS Config's alb-waf-enabled rule checks whether WAF is associated with Application Load Balancers."],

["A company's API should only be callable from its own website in browsers, and should reject requests from other origins in the browser. Which configuration helps?",
 ["Configure CORS on the API to allow only the website's origin", "Use a NAT gateway", "Use VPC Flow Logs", "Use a gateway endpoint"],
 0, "CORS controls which origins browsers allow to call the API. It is a browser control, so it should be combined with real authentication."],

["A company wants a managed service that continuously looks for and blocks IP addresses known for malicious activity, as identified by AWS threat intelligence, before they reach its ALB. Which option should be used?",
 ["AWS WAF Amazon IP reputation list managed rule group", "Network ACLs updated monthly", "Security groups", "AWS Backup"],
 0, "The Amazon IP reputation list managed rule group blocks IP addresses associated with bots and threats, using Amazon threat intelligence."],

["A company uses Route 53 for DNS. What protection does Route 53 provide against DDoS attacks?",
 ["Route 53 is protected by Shield Standard and uses shuffle sharding and anycast striping, and it can be added to Shield Advanced", "Route 53 has no DDoS protection", "Route 53 requires AWS WAF to be protected", "Route 53 blocks all traffic from unknown countries"],
 0, "Route 53 is designed for high availability using anycast and shuffle sharding, has Shield Standard protection, and can be protected by Shield Advanced."],

["Which actions reduce the attack surface of a public web application? (Choose TWO.)",
 ["Use CloudFront in front of the origin and restrict origin access to CloudFront", "Keep application servers in private subnets", "Open all ports in security groups", "Assign public IPs to databases", "Turn off TLS"],
 [0, 1], "Restricting the origin to CloudFront and keeping servers private limits which components can be reached from the internet."],

["A company wants to use its corporate SAML IdP for sign-in to a customer-facing application backed by Amazon Cognito. How can this be achieved?",
 ["Add the SAML IdP as a federated identity provider in the Cognito user pool", "Create IAM users", "Use IAM Identity Center for customers", "Use API keys"],
 0, "Cognito user pools support federation with SAML and OIDC identity providers as well as social providers."],

["A company has an Amazon API Gateway REST API that must be accessible only from a specific set of AWS accounts. What is the simplest way to restrict access?",
 ["Use an API Gateway resource policy that allows only those account principals, with IAM authorization", "Use CORS", "Use API keys", "Use a usage plan"],
 0, "API Gateway resource policies can allow or deny access based on source accounts, IAM principals, IP ranges, or VPC endpoints."],

["An application uses AWS WAF and wants to temporarily block a list of 10,000 IP addresses identified as attackers. What should be used in the web ACL?",
 ["An IP set referenced by a rule", "10,000 separate rules", "A security group with 10,000 rules", "A geo match rule"],
 0, "WAF IP sets store large lists of IP addresses or CIDR ranges and are referenced by rules, making them easy to update."]
]);
