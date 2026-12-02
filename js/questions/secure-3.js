// Domain 1: Design Secure Architectures — KMS, CloudHSM, secrets and certificates
QB.add('Secure', 'SEC', [
["An application connects to an Amazon RDS database. The company requires the database password to be rotated automatically every 30 days without application downtime. Which service should store the credentials?",
 ["AWS Secrets Manager with automatic rotation", "AWS Systems Manager Parameter Store standard parameters", "An encrypted file in Amazon S3", "Lambda environment variables"],
 0, "Secrets Manager stores secrets securely and has built-in automatic rotation for Amazon RDS credentials through rotation Lambda functions."],

["A company stores application configuration values, some of them sensitive, and wants a low-cost service with versioning and IAM access control. Automatic rotation is not required. Which service fits BEST?",
 ["AWS Systems Manager Parameter Store with SecureString parameters", "AWS Secrets Manager", "Amazon DynamoDB", "AWS CloudHSM"],
 0, "Parameter Store standard parameters are free, support SecureString values encrypted with KMS, versioning, and IAM-based access. Secrets Manager adds rotation at extra cost."],

["A company must store encryption keys in a single-tenant hardware security module that it fully controls, with FIPS 140-2 Level 3 validation, and AWS must have no access to the keys. Which service should be used?",
 ["AWS CloudHSM", "AWS KMS with AWS managed keys", "AWS Secrets Manager", "AWS Certificate Manager"],
 0, "CloudHSM provides dedicated, single-tenant HSMs in your VPC that you manage. AWS cannot access your keys."],

["A company wants AWS KMS to automatically rotate the key material of its customer managed symmetric KMS key. What should be done?",
 ["Enable automatic key rotation on the KMS key", "Create a new key every year and update all applications", "Use SSE-C", "Delete and re-create the key alias"],
 0, "Automatic rotation for customer managed symmetric keys creates new key material on a schedule (yearly by default, configurable). The key ID and ARN stay the same and old material is kept to decrypt older data."],

["Which statement about AWS KMS key policies is correct?",
 ["Every KMS key must have a key policy, and IAM policies only grant access to a key if the key policy allows it", "IAM policies alone always grant KMS access", "Key policies are optional", "Key policies can only be attached to AWS managed keys"],
 0, "The key policy is the primary access control for KMS keys. IAM policies take effect only if the key policy allows the account to delegate access through IAM (the default key policy does)."],

["A company needs to encrypt data in one Region and decrypt it in another Region without re-encrypting or making cross-Region KMS calls. What should be used?",
 ["AWS KMS multi-Region keys", "Two unrelated KMS keys", "SSE-S3", "CloudHSM in one Region only"],
 0, "Multi-Region keys are related keys in different Regions with the same key ID and key material, so data encrypted in one Region can be decrypted in another."],

["A company wants to provide HTTPS for a website behind an Application Load Balancer using a free, automatically renewed public TLS certificate. Which service should be used?",
 ["AWS Certificate Manager (ACM)", "AWS CloudHSM", "AWS KMS", "IAM server certificates uploaded manually"],
 0, "ACM issues free public certificates for use with integrated services such as ALB, CloudFront, and API Gateway, and renews them automatically."],

["A company uses Amazon CloudFront with a custom domain name and an ACM certificate. In which Region must the certificate be requested?",
 ["US East (N. Virginia) us-east-1", "The Region of the origin", "Any Region", "The Region closest to most users"],
 0, "CloudFront only uses ACM certificates from us-east-1, because CloudFront is a global service managed from that Region."],

["An internal application needs private TLS certificates for services within a VPC, issued and managed by AWS. Which service should be used?",
 ["AWS Private Certificate Authority (AWS Private CA)", "ACM public certificates", "AWS KMS", "AWS Secrets Manager"],
 0, "AWS Private CA lets you create a private certificate authority hierarchy and issue private certificates for internal resources, integrated with ACM."],

["A KMS key that encrypts critical data was scheduled for deletion by mistake. What should the team do?",
 ["Cancel the key deletion during the waiting period (7–30 days)", "Restore the key from a backup in S3", "Ask AWS Support to recover it after deletion", "Create a new key with the same alias"],
 0, "KMS key deletion requires a waiting period of 7 to 30 days, during which deletion can be canceled. After deletion, data encrypted with the key cannot be decrypted."],

["A company wants to be alerted if anyone tries to use a KMS key that is pending deletion. How can this be done?",
 ["Create a CloudWatch alarm on CloudTrail events for the key and notify via Amazon SNS", "Enable S3 versioning", "Use AWS Shield", "Turn on key rotation"],
 0, "Attempts to use a key pending deletion are logged in CloudTrail. A metric filter or EventBridge rule with a CloudWatch alarm and SNS can notify the team."],

["Which TWO services can be used to store database credentials securely and retrieve them at runtime from AWS Lambda? (Choose TWO.)",
 ["AWS Secrets Manager", "AWS Systems Manager Parameter Store SecureString", "Amazon CloudWatch Logs", "Amazon S3 public bucket", "Amazon SQS message attributes"],
 [0, 1], "Secrets Manager and Parameter Store SecureString both encrypt values with KMS and control retrieval through IAM."],

["A company needs to temporarily allow an AWS service to use a KMS key on behalf of a principal, and revoke this later without changing the key policy. Which KMS feature fits?",
 ["KMS grants", "KMS aliases", "Key rotation", "Multi-Region replica keys"],
 0, "Grants give temporary, delegated permissions to use a KMS key and can be retired or revoked without editing the key policy."],

["A company's compliance team requires that it supplies its own key material generated on-premises for a KMS key, and can delete that material on demand. What should be used?",
 ["A KMS key with imported key material (BYOK)", "An AWS managed key", "An AWS owned key", "SSE-S3"],
 0, "KMS supports importing your own key material. You control its generation, can set an expiration, and can delete it immediately."],

["A company wants KMS keys backed by HSMs it controls in its own CloudHSM cluster, while still using KMS integration with AWS services. Which feature allows this?",
 ["A KMS custom key store backed by AWS CloudHSM", "Multi-Region keys", "AWS managed keys", "Secrets Manager rotation"],
 0, "A CloudHSM key store is a KMS custom key store where key material is generated and used in your CloudHSM cluster, while services call KMS as usual."],

["Which statement about AWS managed KMS keys (for example, aws/s3) is correct?",
 ["You can view them and audit their use, but you cannot change their key policy", "You can edit their key policies", "They cannot be audited in CloudTrail", "They can be shared with other accounts"],
 0, "AWS managed keys are created by AWS services in your account. You can see them and their use in CloudTrail, but cannot manage their policies or share them cross-account."],

["An EBS snapshot encrypted with the default aws/ebs key must be shared with another account. What must be done?",
 ["Copy the snapshot and re-encrypt it with a customer managed key, share that key with the other account, then share the snapshot", "Share the snapshot directly", "Make the snapshot public", "Disable encryption on the snapshot"],
 0, "Snapshots encrypted with AWS managed keys cannot be shared. Re-encrypt with a customer managed key whose policy allows the target account, then share."],

["A company wants to rotate the credentials for a third-party API key stored in Secrets Manager. The third-party API has no AWS integration. How can automatic rotation be implemented?",
 ["Write a custom rotation Lambda function and configure Secrets Manager to use it", "Secrets Manager cannot rotate non-AWS secrets", "Use Parameter Store automatic rotation", "Use KMS key rotation"],
 0, "Secrets Manager supports custom rotation Lambda functions that can call any external API to create and set a new secret value."],

["Secrets Manager secrets must be available in a disaster recovery Region if the primary Region fails. What is the simplest option?",
 ["Configure Secrets Manager replication of the secret to the DR Region", "Copy secrets manually each month", "Store the secrets in S3 with CRR", "Use a KMS multi-Region key only"],
 0, "Secrets Manager can replicate secrets to other Regions, keeping replicas in sync with the primary secret, including rotation."],

["A company wants to make sure that only the payment application role can decrypt data encrypted with a particular KMS key, even if other users are administrators in the account. What should be done?",
 ["Write the key policy to grant decrypt only to the payment role and not delegate to IAM for decrypt", "Use IAM policies on administrators", "Use SSE-S3", "Enable key rotation"],
 0, "Key policies control access to KMS keys. If the key policy grants kms:Decrypt only to the specific role and does not enable IAM policy delegation, administrators cannot grant themselves decrypt through IAM."],

["Which encryption context feature of KMS helps with security?",
 ["It provides additional authenticated data that must match on decrypt and appears in CloudTrail logs", "It replaces the key policy", "It encrypts the key material", "It disables rotation"],
 0, "Encryption context is a set of key-value pairs used as additional authenticated data. It must be supplied to decrypt and it is logged, which helps with auditing and policy conditions."],

["A company must encrypt data larger than 4 KB with KMS in a custom application. What is the correct approach?",
 ["Call GenerateDataKey, encrypt data locally with the plaintext data key, and store the encrypted data key with the data", "Call Encrypt on the KMS key with the full data", "Use KMS to store the data", "Split data into 4 KB chunks and call Encrypt for each"],
 0, "KMS Encrypt handles up to 4 KB. For larger data, use envelope encryption with GenerateDataKey (the AWS Encryption SDK does this for you)."],

["A company wants a TLS certificate for an Amazon EC2 web server that terminates TLS itself (not via ALB). Public ACM certificates cannot be exported. What are valid options? (Choose TWO.)",
 ["Put an ALB or Network Load Balancer with TLS in front of the instance and use an ACM certificate there", "Obtain a certificate from a third-party CA and install it on the instance", "Export the ACM public certificate private key", "Use AWS KMS as the certificate", "Use an IAM access key as the certificate"],
 [0, 1], "Public ACM certificates can only be used on integrated services such as load balancers and CloudFront. To terminate TLS on EC2, use a load balancer in front or a certificate from another CA (or an exportable ACM certificate where supported)."],

["An application must decrypt thousands of data keys per second through KMS and is throttled. What can reduce KMS requests?",
 ["Use data key caching in the AWS Encryption SDK", "Turn off encryption", "Use a new KMS key per request", "Request a lower KMS quota"],
 0, "Data key caching in the AWS Encryption SDK reuses data keys for a limited time or number of messages, reducing calls to KMS."],

["Which service lets you audit when a KMS key was used, by whom, and for which operation?",
 ["AWS CloudTrail", "Amazon Inspector", "AWS X-Ray", "Amazon Macie"],
 0, "All KMS API calls, including Encrypt, Decrypt, and GenerateDataKey, are logged in AWS CloudTrail."],

["A company stores RDS credentials in Secrets Manager. The Lambda function that reads the secret runs in a private subnet with no NAT gateway. What is needed to reach Secrets Manager?",
 ["An interface VPC endpoint for Secrets Manager", "A gateway VPC endpoint for Secrets Manager", "An internet gateway attached to the private subnet", "VPC peering with Secrets Manager"],
 0, "Secrets Manager is reached privately from a VPC through an interface endpoint (AWS PrivateLink). Gateway endpoints exist only for S3 and DynamoDB."],

["A company wants ACM certificates to be renewed automatically for a domain validated by DNS in Route 53. What validation method should be used?",
 ["DNS validation with the CNAME record kept in place", "Email validation", "HTTP file validation on EC2", "No validation is needed"],
 0, "With DNS validation, as long as the CNAME record stays in DNS, ACM can renew the certificate automatically without action."],

["Which TWO items are true about AWS CloudHSM compared with AWS KMS? (Choose TWO.)",
 ["CloudHSM gives single-tenant HSMs that the customer manages, including users and keys", "CloudHSM supports industry-standard APIs such as PKCS#11, JCE, and CNG", "CloudHSM is a fully serverless global service", "CloudHSM keys are automatically backed up to the customer's S3 bucket in plaintext", "CloudHSM is integrated with every AWS service by default"],
 [0, 1], "CloudHSM provides dedicated HSMs controlled by the customer and supports standard cryptographic APIs. KMS is the managed, broadly integrated option."],

["A company runs an Oracle database on EC2 and wants Transparent Data Encryption (TDE) with keys stored in an HSM it controls. Which service fits?",
 ["AWS CloudHSM", "AWS Secrets Manager", "Amazon Macie", "S3 Bucket Keys"],
 0, "CloudHSM can act as the external key store for Oracle TDE and other applications needing HSM-backed keys under customer control."],

["A security policy states that application secrets must never appear in AWS CloudFormation templates or in the stack console. How should a stack reference a database password?",
 ["Use a dynamic reference to Secrets Manager or Parameter Store SecureString in the template", "Put the password in a template parameter default", "Store the password in the template's Outputs", "Hard-code it in the template"],
 0, "CloudFormation dynamic references ({{resolve:secretsmanager:...}}) retrieve secrets at deployment time without exposing them in the template."],

["A company uses Amazon RDS and wants Secrets Manager to manage the master user password automatically without writing rotation code. What should be enabled?",
 ["RDS integration with Secrets Manager (manage master user password)", "IAM database authentication", "RDS Proxy only", "Parameter Store"],
 0, "Amazon RDS can manage the master password in Secrets Manager for you, including automatic rotation."],

["A company needs to encrypt data in Amazon DynamoDB with a key whose usage is visible in CloudTrail and whose policy the company controls. Which option should be selected?",
 ["A customer managed KMS key", "An AWS owned key", "No encryption", "Client-side SSE-C"],
 0, "DynamoDB supports AWS owned keys (default), AWS managed keys, and customer managed keys. Only customer managed keys give full control of key policies, rotation, and audit."],

["A company needs to protect sensitive fields, such as credit card numbers, end to end so that they are encrypted at the edge and only a specific backend service can decrypt them. Which CloudFront feature helps?",
 ["CloudFront field-level encryption", "Origin access control", "Signed cookies", "Geo restriction"],
 0, "Field-level encryption encrypts specific POST fields at the edge with a public key, so only the application holding the private key can decrypt them."],

["Which TWO statements about KMS key rotation are correct? (Choose TWO.)",
 ["Automatic rotation keeps previous key material so old ciphertext can still be decrypted", "Rotation changes the key ID, so applications must be updated", "Asymmetric KMS keys do not support automatic rotation", "Rotation re-encrypts all existing data", "AWS managed keys are never rotated"],
 [0, 2], "Rotation keeps older material for decryption and does not change the key ID. Automatic rotation is not available for asymmetric keys. AWS managed keys rotate every year."],

["An application signs JSON Web Tokens and needs an asymmetric key whose private key never leaves AWS. Which option fits?",
 ["An asymmetric KMS key used with the Sign and Verify APIs", "A symmetric KMS key", "An ACM public certificate", "A Secrets Manager secret containing the private key"],
 0, "KMS asymmetric keys support Sign/Verify. The private key never leaves KMS unencrypted."],

["A company has strict separation of duties: key administrators must manage KMS keys but must not be able to use them to decrypt data. How should the key policy be set?",
 ["Give key administrators management permissions (Create, Describe, Enable, Disable, ScheduleKeyDeletion) but not Encrypt/Decrypt, and give key users only usage permissions", "Give everyone kms:*", "Use one IAM role for both", "Use AWS managed keys"],
 0, "KMS key policies support separate statements for key administrators and key users, enforcing separation of duties."],

["A company wants to stop secrets from leaking into application logs in Amazon CloudWatch Logs. Which feature can mask sensitive data in log events?",
 ["CloudWatch Logs data protection policies", "CloudWatch metric filters", "AWS X-Ray sampling", "CloudTrail Insights"],
 0, "CloudWatch Logs data protection policies detect and mask sensitive data such as credentials and PII in log events."],

["A Lambda function needs a secret at startup and must not call Secrets Manager on every invocation, to reduce latency and cost. What is a recommended approach?",
 ["Use the AWS Parameters and Secrets Lambda Extension to cache the secret", "Store the secret in plaintext environment variables", "Hard-code the secret", "Call Secrets Manager in every invocation"],
 0, "The Parameters and Secrets Lambda Extension caches secrets and parameters locally in the execution environment, reducing API calls while keeping secrets out of code."],

["An auditor asks how a company proves that AWS cannot access data encrypted with keys stored outside of AWS entirely. Which KMS feature keeps key material in an external key manager?",
 ["KMS external key store (XKS)", "Multi-Region keys", "Key grants", "AWS managed keys"],
 0, "An external key store lets KMS keys be backed by key material held in an external key manager outside AWS. Each cryptographic operation calls the external manager."],

["A company encrypts Amazon EFS file systems. When can encryption at rest be enabled?",
 ["Only when the file system is created", "At any time from the console", "Only after mounting", "Only for One Zone file systems"],
 0, "EFS encryption at rest must be enabled when the file system is created. To encrypt an existing file system, create a new encrypted one and copy the data."],

["A company wants to enforce that all new EFS file systems are created with encryption at rest. Which mechanism enforces this preventively?",
 ["An IAM policy or SCP that denies elasticfilesystem:CreateFileSystem when elasticfilesystem:Encrypted is false", "AWS Config remediation after creation only", "CloudWatch alarms", "S3 Block Public Access"],
 0, "The elasticfilesystem:Encrypted condition key lets IAM policies or SCPs deny creation of unencrypted file systems."],

["A company must store encrypted data in Amazon Redshift using a key that it manages. Which options are supported? (Choose TWO.)",
 ["AWS KMS customer managed key", "An HSM (AWS CloudHSM) for Redshift key management", "SSE-C headers on queries", "S3 Object Lock", "An IAM access key"],
 [0, 1], "Amazon Redshift supports cluster encryption with AWS KMS keys or with an HSM, such as AWS CloudHSM."],

["Which AWS service can automatically provision and renew private certificates for internal load balancers when used together with AWS Private CA?",
 ["AWS Certificate Manager", "AWS Secrets Manager", "IAM", "Amazon Route 53"],
 0, "ACM can request private certificates from AWS Private CA and manage their renewal for integrated services such as internal ALBs."],

["A company wants to make sure that its developers can use KMS keys only through specific AWS services (for example, S3 and EBS) and not call KMS directly. Which condition key supports this?",
 ["kms:ViaService", "aws:SourceIp", "kms:KeySpec", "aws:RequestedRegion"],
 0, "The kms:ViaService condition key limits use of a KMS key to requests that come from specified AWS services on the principal's behalf."],

["A company has strict rules that encryption keys for one business unit must not be usable by another unit's accounts. What is a good design?",
 ["Use separate customer managed KMS keys per business unit, in their own accounts, with key policies granting access only to their principals", "Use one AWS managed key for all", "Share a single key with all accounts", "Use SSE-S3 for everything"],
 0, "Separate customer managed keys with restrictive key policies isolate cryptographic access between business units."],

["A company wants a central view of certificate expiry and to be alerted 45 days before an imported (non-renewable) certificate in ACM expires. How can this be achieved?",
 ["Use the ACM certificate expiry EventBridge events or the AWS Config acm-certificate-expiration-check rule with notifications", "Use S3 Inventory", "Use Amazon Macie", "Use AWS Shield Advanced"],
 0, "ACM emits daily expiration events through EventBridge, and AWS Config has a managed rule to check certificate expiry. Both can trigger notifications."],

["Why should a solutions architect prefer IAM roles and Secrets Manager over hard-coded credentials? (Choose TWO.)",
 ["They provide short-lived or rotatable credentials that reduce exposure if leaked", "They allow centralized, auditable access control", "They make applications faster", "They remove the need for encryption", "They are required for all AWS services"],
 [0, 1], "Temporary or rotatable credentials limit the damage from leaks, and central management through IAM and Secrets Manager provides auditing and access control."]
]);
