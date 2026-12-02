// Domain 1: Design Secure Architectures — Amazon S3 security and data protection
QB.add('Secure', 'SEC', [
["A company stores confidential documents in Amazon S3. It must control and audit the use of encryption keys and be able to disable a key at any time. Which encryption option meets these requirements?",
 ["SSE-S3 (Amazon S3 managed keys)", "SSE-KMS with a customer managed KMS key", "Client-side encryption with a key stored in the bucket", "No encryption, with bucket policies only"],
 1, "SSE-KMS with a customer managed key lets the company control the key policy, rotate or disable the key, and audit each use of the key in AWS CloudTrail."],

["A company wants every new object uploaded to an S3 bucket to be encrypted, even if the uploader does not request encryption. What is the simplest way to do this?",
 ["Configure default encryption on the bucket", "Write a Lambda function that encrypts objects after upload", "Use S3 Object Lock", "Enable versioning"],
 0, "Bucket default encryption automatically encrypts new objects with SSE-S3 or SSE-KMS when the request does not specify encryption. (S3 also applies SSE-S3 by default to all new objects.)"],

["A company must store financial records in S3 so that they cannot be deleted or overwritten by anyone, including the root user, for 7 years. What should be used?",
 ["S3 Object Lock in compliance mode with a 7-year retention period", "S3 Object Lock in governance mode", "S3 versioning with MFA delete", "An S3 lifecycle rule to Glacier Deep Archive"],
 0, "Object Lock compliance mode stops any user, including the root user, from deleting or overwriting a locked object version until the retention period ends. Governance mode can be bypassed with special permissions."],

["A company serves private videos from S3 to paying customers through a website. Links must expire after 1 hour. The S3 bucket must not be public. What is the simplest solution?",
 ["Generate S3 presigned URLs that expire after 1 hour", "Make the bucket public and hide the URLs", "Use S3 Transfer Acceleration", "Enable S3 Requester Pays"],
 0, "Presigned URLs grant time-limited access to specific private objects using the permissions of the identity that signed the URL."],

["A static website is hosted in a private S3 bucket and served through Amazon CloudFront. Users must not be able to bypass CloudFront and access the bucket directly. What should be configured?",
 ["CloudFront origin access control (OAC) and a bucket policy that allows only the CloudFront distribution", "S3 static website hosting with a public bucket policy", "An S3 bucket ACL granting public read", "AWS WAF on the S3 bucket"],
 0, "OAC signs CloudFront requests to S3. A bucket policy that allows only the CloudFront service principal with the distribution's ARN blocks direct access."],

["A company needs to automatically find personally identifiable information (PII), such as credit card numbers, in millions of objects stored in S3. Which service should be used?",
 ["Amazon Macie", "Amazon GuardDuty", "Amazon Inspector", "AWS Shield"],
 0, "Amazon Macie uses machine learning and pattern matching to discover and report sensitive data such as PII in Amazon S3."],

["A company wants to protect S3 objects from accidental deletion and be able to restore previous versions. Which feature should be enabled?",
 ["S3 Versioning", "S3 Transfer Acceleration", "S3 Inventory", "S3 Select"],
 0, "Versioning keeps every version of an object. Deleting adds a delete marker, and earlier versions can be restored."],

["A bucket has versioning enabled. The security team wants an additional safeguard so that permanently deleting object versions or changing the versioning state requires a second authentication factor. What should be enabled?",
 ["MFA Delete", "Object Lock governance mode", "Default encryption", "Requester Pays"],
 0, "MFA Delete requires the bucket owner's MFA code to permanently delete an object version or to change the bucket's versioning state."],

["A company wants different applications to access a shared S3 bucket with different permissions and network controls, without one large, complex bucket policy. What should be used?",
 ["S3 Access Points, each with its own access point policy", "Multiple bucket ACLs", "S3 Batch Operations", "S3 Object Lambda only"],
 0, "S3 Access Points provide separate hostnames with their own policies (and optionally VPC-only access), which simplifies managing access to shared datasets."],

["Which encryption option requires the customer to provide the encryption key with every S3 PUT and GET request, and AWS does not store the key?",
 ["SSE-C", "SSE-S3", "SSE-KMS", "DSSE-KMS"],
 0, "With SSE-C, S3 performs encryption using a key the customer provides in each request. S3 does not store the key, only a salted HMAC to validate it."],

["A company using SSE-KMS on a very busy S3 bucket gets KMS throttling errors and higher KMS costs. What should a solutions architect enable?",
 ["S3 Bucket Keys", "S3 Transfer Acceleration", "Multi-Region access points", "S3 Intelligent-Tiering"],
 0, "S3 Bucket Keys create a short-lived bucket-level key from KMS that S3 uses to encrypt objects, reducing requests to AWS KMS by up to 99%."],

["A company must keep audit logs of every request made to an S3 bucket, including the requester, bucket name, request time, and action. Which options record this? (Choose TWO.)",
 ["S3 server access logging", "AWS CloudTrail data events for S3", "S3 Inventory reports", "Amazon S3 Storage Lens", "S3 event notifications to SQS only"],
 [0, 1], "S3 server access logs and CloudTrail data events both record object-level requests. CloudTrail data events integrate with CloudTrail Lake and EventBridge."],

["Data in an S3 bucket must stay inside the company's VPC traffic path when accessed from EC2 instances in private subnets, without using a NAT gateway or internet gateway. What should be used?",
 ["An S3 gateway VPC endpoint", "A public IP on each instance", "AWS Direct Connect", "S3 Transfer Acceleration"],
 0, "A gateway VPC endpoint for S3 adds a route in the route table so traffic to S3 stays on the AWS network without an internet gateway or NAT."],

["A company wants to give a business partner temporary upload access to a single prefix in a private bucket via a web form, without creating AWS credentials for them. What is the best approach?",
 ["Generate presigned POST or PUT URLs from a backend service", "Make the prefix public-writable", "Create an IAM user for the partner", "Enable cross-origin resource sharing (CORS) only"],
 0, "Presigned URLs for PUT or POST let unauthenticated clients upload a specific object for a limited time using the backend's permissions."],

["Objects in a source bucket encrypted with SSE-KMS must be replicated to a bucket in another Region for compliance. What must be configured? (Choose TWO.)",
 ["Enable versioning on both the source and destination buckets", "Configure the replication rule to replicate KMS-encrypted objects and specify a KMS key in the destination Region", "Enable S3 Transfer Acceleration", "Use S3 Select", "Disable default encryption"],
 [0, 1], "Replication requires versioning on both buckets. For SSE-KMS objects, the rule must explicitly enable replication of KMS-encrypted objects and name a destination KMS key, and the replication role needs KMS permissions."],

["A company has thousands of S3 buckets across accounts and wants an organization-wide dashboard showing storage usage, activity trends, and buckets without encryption or with public access. Which feature provides this?",
 ["Amazon S3 Storage Lens", "S3 Inventory", "AWS Cost Explorer", "S3 Batch Operations"],
 0, "S3 Storage Lens provides organization-wide visibility into storage usage and activity, with metrics and recommendations, including data protection metrics."],

["A company accidentally made a bucket public. Which feature would have prevented any public access regardless of bucket policies and ACLs?",
 ["S3 Block Public Access", "S3 Versioning", "S3 Object Lock", "S3 default encryption"],
 0, "Block Public Access settings override bucket policies and ACLs that grant public access, at the bucket or account level."],

["A web application in a browser loads fonts and images from a different S3 bucket domain and gets errors from the browser. What should be configured on the bucket?",
 ["A CORS configuration that allows the website's origin", "A bucket policy that allows Principal *", "S3 Transfer Acceleration", "Requester Pays"],
 0, "Cross-origin resource sharing (CORS) rules on the bucket tell browsers which external origins can access its resources."],

["A company must make sure all data in S3 is encrypted with two independent layers of encryption to meet a regulatory requirement. Which option should be used?",
 ["DSSE-KMS (dual-layer server-side encryption with KMS keys)", "SSE-S3", "SSE-C", "S3 Bucket Keys"],
 0, "DSSE-KMS applies two layers of encryption to objects at rest, which is designed for compliance requirements that call for multilayer encryption."],

["A company wants to keep logs in S3 for 1 year and allow only appends of new objects, but administrators with special permission must be able to remove objects in an emergency. Which Object Lock setting fits?",
 ["Governance mode", "Compliance mode", "Legal hold only with no retention", "MFA Delete"],
 0, "Governance mode protects object versions but allows users with s3:BypassGovernanceRetention permission to override or remove the retention settings."],

["A legal team needs to stop specific objects from being deleted for an unknown length of time while an investigation is ongoing. Which feature should be used?",
 ["S3 Object Lock legal hold", "An S3 lifecycle expiration rule", "S3 Glacier Vault Lock with a 1-day period", "S3 Inventory"],
 0, "A legal hold prevents an object version from being overwritten or deleted until the hold is removed, and it has no expiration date."],

["Which actions protect data in transit between clients and Amazon S3? (Choose TWO.)",
 ["Use HTTPS (TLS) endpoints", "Add a bucket policy that denies requests where aws:SecureTransport is false", "Enable SSE-S3", "Enable S3 Inventory", "Enable versioning"],
 [0, 1], "TLS encrypts data in transit, and a policy denying non-TLS requests enforces it. SSE-S3 protects data at rest, not in transit."],

["A company wants to store archives in S3 Glacier and enforce a WORM policy at the vault level that cannot be changed once locked. Which feature should be used?",
 ["S3 Glacier Vault Lock", "IAM permissions boundary", "S3 Block Public Access", "S3 Bucket Keys"],
 0, "Glacier Vault Lock lets you deploy and lock a vault lock policy, such as WORM controls. After it is locked, the policy can no longer be changed."],

["A security team wants to be notified when an S3 bucket policy is changed to allow public access. Which services can detect this? (Choose TWO.)",
 ["AWS Config with the s3-bucket-public-read-prohibited rule", "IAM Access Analyzer for S3", "S3 Transfer Acceleration", "Amazon Polly", "S3 Select"],
 [0, 1], "AWS Config managed rules detect public buckets, and IAM Access Analyzer for S3 reports buckets accessible from outside the account or publicly."],

["A company wants to transform or redact data, such as removing PII, as objects are retrieved from S3 by certain applications, without storing a second copy. Which feature should be used?",
 ["S3 Object Lambda", "S3 Batch Operations", "S3 Replication", "S3 Select"],
 0, "S3 Object Lambda adds your own Lambda code to GET requests so data can be changed or redacted as it is returned, without creating derived copies."],

["An S3 bucket is accessed only through a VPC interface endpoint from an on-premises network connected by Direct Connect. Which bucket policy condition limits access to that endpoint?",
 ["aws:SourceVpce equal to the interface endpoint ID", "aws:SourceIp equal to the corporate public IP", "s3:prefix", "aws:RequestedRegion"],
 0, "Requests through a VPC endpoint (gateway or interface) can be restricted with the aws:SourceVpce condition key in a bucket policy."],

["A company needs to make sure that only encrypted uploads using a specific KMS key are accepted into a bucket. Which bucket policy approach meets this requirement?",
 ["Deny s3:PutObject if s3:x-amz-server-side-encryption-aws-kms-key-id does not equal the required key ARN", "Allow s3:PutObject for all principals", "Enable versioning", "Enable S3 Inventory"],
 0, "A Deny statement on PutObject conditioned on the KMS key ID header rejects uploads that do not use the required KMS key."],

["A company runs analytics in another account and needs read access to objects in its data lake bucket encrypted with a customer managed KMS key. Which permissions are required? (Choose TWO.)",
 ["The bucket policy must allow the analytics account's role to read the objects", "The KMS key policy must allow the analytics account's role to use kms:Decrypt", "The objects must be re-encrypted with SSE-C", "S3 Transfer Acceleration must be enabled", "The bucket must be public"],
 [0, 1], "Cross-account reads of SSE-KMS objects need S3 permissions and KMS permissions. Both the bucket policy and the key policy (plus the caller's IAM policy) must allow access."],

["A company wants to save storage costs and also protect data from ransomware that could encrypt or delete objects in S3. Which combination provides the STRONGEST protection?",
 ["Versioning plus S3 Object Lock in compliance mode, and replication to a separate account", "A lifecycle rule to delete old versions after 1 day", "Bucket default encryption only", "S3 Intelligent-Tiering"],
 0, "Object Lock prevents deletion or overwrites of protected versions, and replicating to a separately controlled account isolates backups from a compromised account."],

["Which statement about S3 ACLs is correct for new buckets?",
 ["ACLs are disabled by default (Object Ownership is Bucket owner enforced), and access should be managed with policies", "ACLs are required to grant any access", "ACLs override bucket policies", "ACLs can grant access to IAM groups by ARN"],
 0, "New buckets default to Bucket owner enforced Object Ownership, which disables ACLs. AWS recommends using bucket and IAM policies instead."],

["A media company stores data in S3 and wants to ensure that only applications in its own AWS organization can read objects, while blocking access from any principal outside, even if they have a presigned URL created by an external account. Which control helps?",
 ["A bucket policy that denies requests when aws:PrincipalOrgID does not equal the organization ID", "S3 Transfer Acceleration", "S3 Requester Pays", "S3 Inventory"],
 0, "A Deny on aws:PrincipalOrgID not matching blocks all principals outside the organization, including requests signed by external accounts."],

["A company wants all data written to Amazon EBS volumes in an account and Region to be encrypted automatically. What is the simplest approach?",
 ["Enable EBS encryption by default for the Region", "Encrypt each volume manually after creation", "Use an S3 bucket policy", "Enable Amazon Macie"],
 0, "EBS encryption by default makes sure that all new EBS volumes and snapshot copies in the Region are encrypted with the default or a chosen KMS key."],

["An existing unencrypted Amazon EBS volume must be encrypted. What is the correct process?",
 ["Create a snapshot, copy the snapshot with encryption enabled, and create a new volume from the encrypted snapshot", "Turn on encryption in the volume's settings", "Attach the volume to a Nitro instance", "Use SSE-S3"],
 0, "Encryption cannot be enabled directly on an existing unencrypted volume. You copy a snapshot with encryption and create a new encrypted volume from it."],

["A company has an unencrypted Amazon RDS for PostgreSQL DB instance. Policy now requires encryption at rest. What should a solutions architect do?",
 ["Take a snapshot, copy it with encryption enabled, and restore a new encrypted DB instance from the copy", "Modify the DB instance and select encryption", "Enable SSL on the DB instance", "Enable Multi-AZ"],
 0, "RDS encryption must be set at creation time. To encrypt an existing instance, copy a snapshot with encryption enabled and restore it to a new instance."],

["Which services or features provide encryption at rest for data by default without any configuration? (Choose TWO.)",
 ["Amazon S3 (SSE-S3 for new objects)", "Amazon DynamoDB tables", "Amazon EC2 instance store volumes on all instance types", "Amazon EBS volumes in every account by default", "Amazon RDS instances created without the encryption option"],
 [0, 1], "S3 encrypts all new objects with SSE-S3 by default, and DynamoDB encrypts all tables at rest by default. EBS default encryption must be turned on, and RDS encryption must be chosen at creation."],

["An application uploads very large files to S3 from many countries. Security requires data to be encrypted in transit, and users complain uploads are slow. Which feature improves speed while still using HTTPS?",
 ["S3 Transfer Acceleration", "S3 Select", "S3 Object Lock", "S3 Inventory"],
 0, "Transfer Acceleration routes uploads through CloudFront edge locations over the AWS backbone, and it supports HTTPS."],

["A company wants to classify which S3 buckets contain sensitive data and send findings to its security dashboard for all accounts. What combination should be used?",
 ["Amazon Macie with a delegated administrator, sending findings to AWS Security Hub", "Amazon GuardDuty with S3 Protection only", "S3 Storage Lens", "AWS Trusted Advisor"],
 0, "Macie discovers sensitive data across accounts managed by a delegated administrator and can publish findings to Security Hub for a central view."],

["Amazon GuardDuty S3 Protection is enabled. What does it detect?",
 ["Suspicious data access activity, such as unusual API calls from known malicious IPs, by analyzing CloudTrail S3 data events", "PII inside objects", "Unencrypted objects", "Misconfigured lifecycle rules"],
 0, "GuardDuty S3 Protection monitors S3 data events to identify threats such as access from malicious IPs or anomalous behavior. Sensitive content detection is done by Macie."],

["A company wants uploaded files to be scanned for malware before other systems use them. Which approach requires the LEAST custom code?",
 ["Enable GuardDuty Malware Protection for S3 on the upload bucket", "Write an EC2-based antivirus fleet", "Use Amazon Macie", "Use S3 Inventory"],
 0, "GuardDuty Malware Protection for S3 automatically scans newly uploaded objects for malware and can tag them with the scan result."],

["Which TWO statements about presigned URLs are correct? (Choose TWO.)",
 ["They grant access with the permissions of the IAM principal who created them", "They can be valid for a limited time", "They make the bucket public", "They never expire when created by an IAM role", "They require the downloader to have an AWS account"],
 [0, 1], "Presigned URLs use the creator's permissions and expire after a set time (and no later than the expiry of temporary credentials used to sign them)."],

["A company needs to replicate objects to a backup bucket in another account and make sure the backup account owns the replicas. What should be configured?",
 ["S3 Replication with the owner override option (change replica ownership to the destination bucket owner)", "S3 Inventory", "CloudFront", "S3 Select"],
 0, "Replication supports changing the replica owner to the destination account, so the destination account has full control of replicated objects."],

["An S3 bucket stores data that must only be readable from the company's corporate IP range. Which bucket policy condition meets this requirement for internet access?",
 ["aws:SourceIp with the corporate public CIDR range", "aws:SourceVpce", "s3:max-keys", "aws:PrincipalType"],
 0, "aws:SourceIp matches the public IP address of the request, so it can restrict access to the corporate public IP ranges."],

["What is the purpose of AWS KMS envelope encryption used by services such as S3 with SSE-KMS?",
 ["Data is encrypted with a data key, and the data key is encrypted with a KMS key", "Data is encrypted directly by the KMS key for every object regardless of size", "Data is encrypted twice with the same key", "The key is stored in the object metadata in plaintext"],
 0, "Envelope encryption encrypts data locally with a data key and protects the data key by encrypting it under a KMS key, avoiding sending large data to KMS."],

["A company wants a single global endpoint for S3 buckets in multiple Regions that routes requests to the closest bucket, with replication between them. Which feature provides this?",
 ["S3 Multi-Region Access Points", "S3 Transfer Acceleration", "CloudFront with one origin", "S3 Access Grants"],
 0, "Multi-Region Access Points give a global endpoint that routes requests over the AWS network to the closest bucket and can be combined with replication and failover controls."],

["A company wants to grant corporate directory users access to specific S3 prefixes based on their identity in IAM Identity Center, without writing many IAM policies. Which feature is designed for this?",
 ["S3 Access Grants", "S3 Object Lock", "S3 Inventory", "S3 Storage Lens"],
 0, "S3 Access Grants maps identities in a directory (such as IAM Identity Center) or IAM principals to S3 datasets and vends temporary credentials, simplifying large-scale access control."],

["Which action makes sure that an S3 bucket used for CloudTrail logs cannot have logs altered without detection?",
 ["Enable CloudTrail log file integrity validation", "Enable S3 Transfer Acceleration", "Enable Requester Pays", "Enable S3 Select"],
 0, "CloudTrail log file integrity validation creates digitally signed digest files that let you detect whether log files were modified or deleted."],

["A healthcare company must make sure that data copied to a disaster recovery Region stays encrypted with keys it controls in that Region. What should be used when replicating RDS snapshots across Regions?",
 ["Copy the snapshot to the other Region and specify a KMS key in the destination Region", "Copy the snapshot without encryption and encrypt it later", "Use the same KMS key ARN from the source Region", "Use SSE-C"],
 0, "KMS keys are Regional. When copying an encrypted snapshot across Regions, you specify a KMS key in the destination Region (or use a multi-Region key)."],

["A company wants to stop users from uploading objects to S3 without encryption headers when using older tools. However, S3 now encrypts all objects by default. What is the remaining reason to use a bucket policy requiring SSE-KMS?",
 ["To enforce a specific encryption type and key (SSE-KMS with a chosen key) instead of the default SSE-S3", "To enable versioning", "To reduce storage costs", "To enable CloudFront caching"],
 0, "Default encryption uses SSE-S3 unless configured otherwise. A bucket policy can require SSE-KMS and a particular key for compliance and auditing."]
]);
