// Domain 1: Design Secure Architectures — detection, governance and compliance
QB.add('Secure', 'SEC', [
["A company needs a record of all API calls made in all its AWS accounts, stored centrally for one year, and protected from tampering. What is the BEST solution?",
 ["Create an organization trail in AWS CloudTrail delivering to a central S3 bucket in a log archive account, with log file validation and restrictive bucket policies", "Enable CloudTrail event history in each account", "Enable VPC Flow Logs", "Use AWS Config only"],
 0, "An organization trail captures events from all accounts. A dedicated log archive account, S3 bucket policies, Object Lock, and log file validation protect the logs."],

["A security team wants a single place to view and prioritize security findings from GuardDuty, Inspector, Macie, and AWS Config across all accounts, and to check against the CIS AWS Foundations Benchmark. Which service should be used?",
 ["AWS Security Hub", "Amazon Detective", "AWS Trusted Advisor", "AWS Artifact"],
 0, "Security Hub aggregates findings from AWS and partner services in a standard format and runs automated security checks against standards such as CIS and AWS Foundational Security Best Practices."],

["A company needs to automatically scan EC2 instances, container images in Amazon ECR, and Lambda functions for software vulnerabilities and unintended network exposure. Which service should be used?",
 ["Amazon Inspector", "Amazon GuardDuty", "Amazon Macie", "AWS Shield"],
 0, "Amazon Inspector continuously scans EC2, ECR images, and Lambda functions for CVEs and network reachability issues."],

["After GuardDuty reports a suspicious finding, an analyst wants to investigate the root cause by visualizing related activity across CloudTrail, VPC Flow Logs, and GuardDuty findings. Which service helps?",
 ["Amazon Detective", "AWS Config", "Amazon Inspector", "AWS Audit Manager"],
 0, "Amazon Detective automatically builds behavior graphs from log data to help investigate and find the root cause of security findings."],

["A company must continuously record configuration changes to its AWS resources and evaluate whether they comply with internal rules, such as 'all EBS volumes must be encrypted'. Which service should be used?",
 ["AWS Config with Config rules", "AWS CloudTrail only", "Amazon CloudWatch metrics", "AWS Systems Manager Patch Manager"],
 0, "AWS Config records resource configurations and their history, and Config rules evaluate compliance continuously."],

["A company wants non-compliant resources detected by AWS Config, such as S3 buckets without default encryption, to be fixed automatically. What should be configured?",
 ["AWS Config remediation actions using Systems Manager Automation documents", "Amazon Inspector", "AWS Artifact", "Amazon Macie"],
 0, "Config rules can have automatic remediation through SSM Automation runbooks that fix non-compliant resources."],

["An auditor asks for the AWS SOC 2 and PCI DSS compliance reports. Where can the company get them?",
 ["AWS Artifact", "AWS Security Hub", "AWS Config", "AWS Trusted Advisor"],
 0, "AWS Artifact provides on-demand access to AWS security and compliance reports and select online agreements."],

["A company needs to continuously collect evidence of its AWS usage to prepare for audits against frameworks such as HIPAA and GDPR. Which service automates evidence collection?",
 ["AWS Audit Manager", "AWS Artifact", "Amazon Inspector", "AWS Shield"],
 0, "Audit Manager continuously collects evidence from AWS resources and maps it to controls in prebuilt or custom frameworks."],

["Under the AWS shared responsibility model, which are the customer's responsibilities when using Amazon EC2? (Choose TWO.)",
 ["Patching the guest operating system", "Configuring security groups", "Physical security of data centers", "Maintaining the hypervisor", "Replacing faulty hardware"],
 [0, 1], "For EC2 (IaaS), customers manage the guest OS, applications, data, and network configuration such as security groups. AWS secures the physical infrastructure and virtualization layer."],

["Which is AWS's responsibility under the shared responsibility model for Amazon RDS?",
 ["Patching the database engine and underlying OS", "Managing database user permissions", "Configuring security groups for the DB instance", "Deciding whether to encrypt data"],
 0, "For managed services such as RDS, AWS handles the OS and database engine patching. Customers manage access, network rules, and encryption settings."],

["A company wants to be alerted in near real time when someone signs in to the AWS console as the root user. What is the simplest solution?",
 ["Create an Amazon EventBridge rule for root ConsoleLogin events from CloudTrail and send a notification through Amazon SNS", "Check the IAM credential report weekly", "Use Amazon Inspector", "Use S3 Inventory"],
 0, "CloudTrail delivers console sign-in events to EventBridge. A rule matching root user sign-ins can send alerts through SNS."],

["A company wants to query one year of CloudTrail events with SQL without managing S3 data and Athena tables. Which feature fits?",
 ["AWS CloudTrail Lake", "CloudTrail event history", "Amazon CloudWatch metrics", "VPC Flow Logs"],
 0, "CloudTrail Lake is a managed data lake for events that stores data with long retention and supports SQL queries."],

["A company needs to detect unusual API activity in its account, such as a sudden spike in resource provisioning calls. Which feature is designed for this?",
 ["CloudTrail Insights", "S3 Storage Lens", "AWS Budgets", "AWS Compute Optimizer"],
 0, "CloudTrail Insights analyzes management events and detects unusual write API call volume or error rates."],

["A company must make sure that all EC2 instances are patched monthly and must report patch compliance. Which service should be used?",
 ["AWS Systems Manager Patch Manager", "Amazon Inspector only", "AWS Config only", "AWS Trusted Advisor"],
 0, "Patch Manager automates patching of managed instances with patch baselines and maintenance windows, and reports compliance."],

["A GuardDuty finding shows that an EC2 instance is communicating with a known bitcoin-mining IP address. What automated response is appropriate?",
 ["Use an EventBridge rule on the GuardDuty finding to trigger a Lambda function or SSM Automation that isolates the instance with a restrictive security group and takes a snapshot for forensics", "Delete the AWS account", "Disable GuardDuty", "Restart the instance"],
 0, "GuardDuty findings are sent to EventBridge. Automated responses can isolate the instance and preserve evidence for investigation."],

["A company wants GuardDuty enabled in every current and future account in its AWS organization, managed centrally. What should be done?",
 ["Designate a GuardDuty delegated administrator account and enable auto-enable for organization members", "Enable GuardDuty manually in each account", "Use an SCP to enable GuardDuty", "Use AWS Artifact"],
 0, "GuardDuty supports a delegated administrator in Organizations that can automatically enable GuardDuty for new member accounts."],

["Which services can detect threats in Amazon EKS clusters, such as suspicious container behavior? (Choose TWO.)",
 ["Amazon GuardDuty EKS Protection and Runtime Monitoring", "Amazon Inspector (container image vulnerability scanning)", "AWS Artifact", "AWS Cost Explorer", "Amazon S3 Glacier"],
 [0, 1], "GuardDuty analyzes EKS audit logs and runtime activity for threats, and Inspector scans container images for vulnerabilities."],

["A company wants to enforce that all resources are tagged with a CostCenter tag using allowed values, across all accounts in its organization. Which feature helps?",
 ["Tag policies in AWS Organizations, combined with SCPs that deny creation without the tag", "Security groups", "AWS Shield", "Amazon Macie"],
 0, "Tag policies standardize tag keys and values. SCPs with aws:RequestTag conditions can deny resource creation without required tags."],

["A company's Lambda function processes sensitive data. Which practices improve its security? (Choose TWO.)",
 ["Use an execution role with least-privilege permissions", "Store secrets in Secrets Manager rather than plaintext environment variables", "Grant the function AdministratorAccess", "Allow public invocation through a function URL without authentication", "Log all sensitive data to CloudWatch Logs"],
 [0, 1], "Least-privilege execution roles and proper secrets management reduce risk. Function URLs should use IAM auth when not meant to be public."],

["A Lambda function URL is used for an internal tool. Only users with IAM credentials in the company's account should call it. How should the function URL be configured?",
 ["Set the auth type to AWS_IAM", "Set the auth type to NONE", "Use CORS only", "Use a public API key"],
 0, "Function URLs support AWS_IAM authentication, which requires SigV4-signed requests from principals with lambda:InvokeFunctionUrl permission."],

["A company wants to verify that the container images it deploys to Amazon ECS come only from its private registry and have been scanned. Which service stores images and supports scanning on push?",
 ["Amazon ECR with enhanced scanning (Amazon Inspector)", "Amazon S3", "AWS CodeCommit", "Docker Hub public repositories"],
 0, "Amazon ECR is a private container registry with basic and enhanced (Inspector-based) vulnerability scanning."],

["A company wants to make sure developers cannot disable AWS Config, GuardDuty, or Security Hub in member accounts. Which control is MOST effective?",
 ["SCPs that deny the API actions to stop or delete these services, excluding a security role", "IAM password policies", "Network ACLs", "AWS Budgets"],
 0, "SCPs act as guardrails that prevent principals in member accounts from disabling security services."],

["Which TWO types of controls does AWS Control Tower provide? (Choose TWO.)",
 ["Preventive controls implemented with SCPs (and RCPs)", "Detective controls implemented with AWS Config rules", "Physical controls at data centers", "Controls that patch operating systems", "Controls that resize EC2 instances"],
 [0, 1], "Control Tower controls are preventive (SCPs/RCPs), detective (Config rules), or proactive (CloudFormation hooks)."],

["A company wants to restrict which actions external principals can perform on its S3 buckets and KMS keys across the whole organization, even if a resource policy is misconfigured. Which feature applies organization-wide limits to resource-based access?",
 ["Resource control policies (RCPs) in AWS Organizations", "IAM groups", "Permissions boundaries", "Session policies"],
 0, "RCPs set the maximum permissions available on resources in member accounts, such as preventing access by identities outside the organization."],

["A company runs Amazon RDS for MySQL and must keep audit logs of database logins and queries for compliance. What should be done?",
 ["Enable the audit plugin (MariaDB Audit Plugin option) and publish logs to CloudWatch Logs", "Enable VPC Flow Logs", "Enable CloudTrail data events for RDS", "Enable Enhanced Monitoring"],
 0, "Database activity such as logins and queries is captured by engine audit logs, which can be published to CloudWatch Logs. CloudTrail records RDS API calls, not SQL queries."],

["A company using Amazon Aurora wants a near real-time stream of database activity for security monitoring, protected from DBAs. Which feature should be used?",
 ["Database Activity Streams", "Performance Insights", "Enhanced Monitoring", "Aurora Backtrack"],
 0, "Database Activity Streams push an encrypted, near real-time stream of database activity to Kinesis, separating monitoring from database administrators."],

["A company wants to make sure that EC2 instances launched in any account use only approved, hardened AMIs. Which approaches help? (Choose TWO.)",
 ["Use an SCP or IAM condition that allows ec2:RunInstances only with approved AMI IDs or AMIs owned by the security account", "Use EC2 Image Builder to build and distribute hardened golden AMIs", "Use Spot Instances", "Use public community AMIs", "Disable CloudTrail"],
 [0, 1], "Image Builder creates hardened AMIs, and policy conditions (or the Allowed AMIs feature) restrict which images can be launched."],

["A company wants to monitor its AWS accounts for publicly shared EBS snapshots and RDS snapshots. Which services can detect this? (Choose TWO.)",
 ["AWS Config managed rules (ebs-snapshot-public-restorable-check, rds-snapshots-public-prohibited)", "AWS Security Hub security standard checks", "Amazon CloudFront", "AWS DataSync", "Amazon Kinesis"],
 [0, 1], "Config managed rules and Security Hub controls check for publicly restorable snapshots."],

["A company stores protected health information (PHI) on AWS. Which step is required before processing PHI?",
 ["Sign a Business Associate Addendum (BAA) with AWS through AWS Artifact and use HIPAA-eligible services", "Enable Shield Advanced", "Use only Spot Instances", "Move all data to Glacier"],
 0, "Under HIPAA, customers must accept the AWS BAA (available in AWS Artifact) and only use HIPAA-eligible services for PHI."],

["A company must make sure all data stays in the EU for data residency. Which control prevents users from creating resources outside EU Regions?",
 ["An SCP that denies actions where aws:RequestedRegion is outside the approved EU Regions (with exceptions for global services)", "S3 Transfer Acceleration", "CloudFront geo restriction", "Route 53 geolocation routing"],
 0, "An SCP using aws:RequestedRegion denies creating resources in non-approved Regions. Control Tower offers this as the Region deny control."],

["A company uses Amazon EventBridge and wants to automatically notify the security team when a security group is modified to allow 0.0.0.0/0 on port 22. Which is the BEST approach?",
 ["Use an AWS Config rule (restricted-ssh) with an EventBridge rule on compliance change to send an SNS notification", "Check security groups manually", "Use AWS Artifact", "Use S3 event notifications"],
 0, "Config detects the non-compliant change, and EventBridge routes compliance change events to SNS or automated remediation."],

["Which TWO services help protect data in an Amazon DynamoDB table? (Choose TWO.)",
 ["IAM fine-grained access control with conditions such as dynamodb:LeadingKeys", "Encryption at rest with AWS KMS", "Security groups attached to the DynamoDB table", "Network ACLs on the DynamoDB service", "S3 Object Lock"],
 [0, 1], "DynamoDB access is controlled with IAM, including item-level fine-grained access, and data is encrypted at rest with KMS. DynamoDB tables do not have security groups."],

["A company wants to allow each user of its app to access only DynamoDB items whose partition key equals their user ID. Which feature should be used?",
 ["IAM policy with the dynamodb:LeadingKeys condition and an identity variable", "DynamoDB Streams", "DynamoDB Accelerator (DAX)", "Global tables"],
 0, "The dynamodb:LeadingKeys condition key restricts access to items whose partition key matches a value such as the Cognito identity ID."],

["A company must keep VPC Flow Logs, CloudTrail logs, and application logs for 7 years at low cost, and query them occasionally. What should be done?",
 ["Store logs in Amazon S3 with lifecycle rules to S3 Glacier storage classes and query with Amazon Athena when needed", "Keep all logs in CloudWatch Logs Standard indefinitely", "Store logs on EBS volumes", "Store logs in DynamoDB"],
 0, "S3 with lifecycle transitions to Glacier classes is cost-effective for long-term retention. Athena can query logs in S3."],

["A company has dozens of accounts and wants a central security account that can query and analyze security data (CloudTrail, VPC Flow Logs, Route 53 logs, findings) in the OCSF standard format. Which service fits?",
 ["Amazon Security Lake", "AWS Artifact", "Amazon Macie", "AWS Budgets"],
 0, "Security Lake centralizes security data from AWS and third-party sources into a data lake in your account, normalized to OCSF."],

["A company wants to evaluate CloudFormation templates before deployment to prevent creating non-compliant resources, such as unencrypted S3 buckets. Which approaches work? (Choose TWO.)",
 ["AWS CloudFormation Guard (cfn-guard) policy checks in the pipeline", "CloudFormation Hooks or Control Tower proactive controls", "Amazon Inspector after deployment only", "AWS Artifact", "S3 Inventory"],
 [0, 1], "cfn-guard validates templates against policy rules, and CloudFormation Hooks (used by proactive controls) can block non-compliant resources at provisioning time."],

["A company needs to delegate administration of Security Hub to a security account and aggregate findings from all Regions into one Region. What should be configured?",
 ["A Security Hub delegated administrator and cross-Region aggregation", "One Security Hub per account with manual exports", "Amazon Detective only", "AWS Config conformance packs only"],
 0, "Security Hub supports delegated administration with Organizations and cross-Region aggregation into a home Region."],

["A company wants the EC2 instances in its fleet to be managed by Systems Manager. Which items are needed? (Choose TWO.)",
 ["The SSM Agent running on the instances", "An instance profile with the AmazonSSMManagedInstanceCore policy (or Default Host Management Configuration)", "A public IP on each instance", "Port 22 open to the internet", "A Dedicated Host"],
 [0, 1], "Systems Manager requires the SSM Agent and permissions to communicate with the service, plus network access (internet, NAT, or VPC endpoints)."],

["Which service provides automated checks and recommendations across security, fault tolerance, cost optimization, and performance, such as detecting open security group ports and exposed access keys?",
 ["AWS Trusted Advisor", "AWS Artifact", "Amazon Detective", "AWS Glue"],
 0, "Trusted Advisor inspects your environment and gives best-practice recommendations in categories including security, cost, performance, fault tolerance, and service limits."],

["A company finds that an IAM user's access key was exposed on a public code repository. What should it do FIRST?",
 ["Deactivate or delete the exposed access key immediately and rotate credentials", "Delete the code repository and do nothing else", "Enable S3 versioning", "Increase the CloudTrail retention"],
 0, "The first step is to deactivate the key to stop misuse, then review CloudTrail for unauthorized activity and remove any created resources. AWS may also apply a quarantine policy automatically."],

["A company wants its AWS environment to follow the AWS Foundational Security Best Practices and see a security score for each account. Which service provides this?",
 ["AWS Security Hub", "Amazon Inspector", "AWS Config advanced queries only", "Amazon Macie"],
 0, "Security Hub runs the AWS Foundational Security Best Practices standard and shows a security score for each standard."],

["A company wants all EC2 instances to send operating system logs to CloudWatch Logs for security analysis. What should be installed and configured?",
 ["The unified Amazon CloudWatch agent", "AWS X-Ray daemon only", "Amazon Inspector agent only", "AWS Backup agent"],
 0, "The CloudWatch agent collects system and application logs and metrics from EC2 and on-premises servers."],

["A company needs to make sure a central security team can access every account in an emergency ('break glass'). What is a secure approach?",
 ["Create a dedicated break-glass role or Identity Center permission set with MFA and alerting on its use, deployed to all accounts with StackSets", "Share the root credentials of all accounts by email", "Create the same IAM user with the same password in each account", "Disable SCPs"],
 0, "A controlled emergency role in every account, protected by MFA and monitored with alerts, provides auditable emergency access."],

["Which practices follow the principle of least privilege in AWS? (Choose TWO.)",
 ["Granting only the permissions required for a task and reviewing them regularly", "Using IAM Access Analyzer to refine policies based on actual usage", "Granting AdministratorAccess to all developers", "Sharing IAM users between teams", "Using root user for automation"],
 [0, 1], "Least privilege means granting only required permissions and continuously refining them using tools such as IAM Access Analyzer and last accessed data."],

["A company's application stores logs that contain customer emails in CloudWatch Logs. Compliance requires that these values be hidden from most users. What should be used?",
 ["A CloudWatch Logs data protection policy with an email address data identifier", "A metric filter", "An S3 lifecycle rule", "AWS Shield"],
 0, "Data protection policies mask sensitive data identifiers such as email addresses. Only principals with logs:Unmask permission can see the original values."],

["A company wants to stop users from launching EC2 instances without encryption on their EBS volumes. Which IAM condition key is used for this?",
 ["ec2:Encrypted", "aws:SecureTransport", "ec2:InstanceType", "aws:RequestedRegion"],
 0, "The ec2:Encrypted condition key can be used in a Deny statement for ec2:RunInstances or ec2:CreateVolume when volumes are not encrypted. Enabling EBS encryption by default is also recommended."],

["A company needs to make sure that only approved AWS services can be used across its organization (for example, deny all machine learning services). What should be used?",
 ["SCPs with an allow list or deny list of services", "IAM groups in the management account", "AWS Budgets actions", "AWS WAF"],
 0, "SCPs can allow only approved services or explicitly deny unapproved services across accounts or OUs."],

["A company wants alerts when an IAM policy is changed in any account. Which pattern achieves this?",
 ["EventBridge rule matching IAM API calls (such as PutUserPolicy, AttachRolePolicy, CreatePolicyVersion) from CloudTrail, targeting SNS", "S3 event notifications", "VPC Flow Logs", "Amazon Inspector findings"],
 0, "IAM API calls are recorded by CloudTrail and can be matched by EventBridge rules, which notify through SNS. IAM events are delivered in us-east-1."]
]);
