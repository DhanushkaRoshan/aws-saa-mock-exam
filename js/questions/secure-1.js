// Domain 1: Design Secure Architectures — IAM, identity and access management
QB.add('Secure', 'SEC', [
["An application running on Amazon EC2 needs to read objects from an S3 bucket. The security team does not allow long-term credentials to be stored on instances. What is the MOST secure way to grant access?",
 ["Create an IAM user, generate access keys, and store them in the application's configuration file", "Attach an IAM role with an S3 read policy to the EC2 instance through an instance profile", "Store IAM user access keys in the EC2 user data script", "Make the S3 bucket public and restrict access with a bucket policy on the instance's public IP"],
 1, "An IAM role attached via an instance profile gives the instance temporary credentials that are rotated automatically through the instance metadata service. No long-term keys are stored on the instance."],

["A company has 40 developers who all need the same set of permissions. New developers join every month. How should a solutions architect manage these permissions with the LEAST operational overhead?",
 ["Attach the same inline policy to each developer's IAM user", "Create an IAM group with a managed policy and add developers to the group", "Create one IAM user that all developers share", "Create an IAM role per developer with an identical policy"],
 1, "IAM groups let you attach policies once and manage membership. Adding a new developer to the group grants all required permissions. Shared users break accountability, and per-user inline policies are hard to maintain."],

["A company uses AWS Organizations. The security team must ensure that no account in the Sandbox OU can launch resources outside the us-east-1 and eu-west-1 Regions, even by account administrators. What should be used?",
 ["An IAM permissions boundary on every IAM user in the accounts", "A service control policy (SCP) attached to the Sandbox OU that denies actions when aws:RequestedRegion is not one of the allowed Regions", "An AWS Config rule that deletes resources in other Regions", "A resource-based policy on each service"],
 1, "SCPs set the maximum available permissions for all principals in member accounts, including the account administrators. A Deny SCP with the aws:RequestedRegion condition prevents actions in unapproved Regions."],

["A developer in Account A needs to access an Amazon DynamoDB table in Account B. What is the recommended approach?",
 ["Create an IAM user in Account B and share its access keys with the developer", "Create an IAM role in Account B that trusts Account A, grant it DynamoDB permissions, and allow the developer to assume it", "Add the developer's IAM user ARN to the DynamoDB table's resource-based policy without any role", "Enable VPC peering between the two accounts"],
 1, "Cross-account access is best granted with an IAM role in the resource account whose trust policy allows the other account's principals to call sts:AssumeRole. The developer receives temporary credentials."],

["A company wants employees to sign in to the AWS Management Console with their existing corporate Microsoft Active Directory credentials and get access to multiple AWS accounts. Which solution requires the LEAST effort?",
 ["Create IAM users that match each AD user", "Use AWS IAM Identity Center connected to the corporate directory, and assign permission sets to accounts", "Write a custom identity broker that calls GetFederationToken", "Use Amazon Cognito user pools for workforce identity"],
 1, "IAM Identity Center (successor to AWS SSO) integrates with Active Directory or an external SAML IdP and provides single sign-on into multiple accounts in AWS Organizations by using permission sets."],

["An administrator lets team leads create IAM roles for their applications. The administrator must make sure that team leads can never create a role with more permissions than a defined set. Which feature meets this requirement?",
 ["IAM permissions boundaries", "IAM access analyzer", "IAM groups", "AWS Config conformance packs"],
 0, "A permissions boundary sets the maximum permissions an identity-based policy can grant to a user or role. Requiring the boundary on created roles (with a condition on iam:PermissionsBoundary) delegates role creation safely."],

["Which statement about the evaluation of IAM policies is correct?",
 ["An explicit Allow always overrides an explicit Deny", "An explicit Deny in any applicable policy overrides any Allow", "If no policy mentions an action, the action is allowed by default", "Resource-based policies are ignored when an identity-based policy exists"],
 1, "IAM evaluation starts with an implicit deny. Any explicit Deny in an applicable policy (SCP, boundary, identity or resource policy) wins over any Allow."],

["A mobile application lets users sign in with Google or Facebook and then upload photos directly to a user-specific prefix in Amazon S3. What should a solutions architect use to provide AWS credentials to the app?",
 ["Embed an IAM user's access keys in the mobile app", "Amazon Cognito identity pools that exchange the social login token for temporary AWS credentials", "AWS IAM Identity Center", "An S3 bucket policy that allows public writes"],
 1, "Cognito identity pools federate social or user-pool identities and return temporary, limited-privilege AWS credentials. A policy variable such as ${cognito-identity.amazonaws.com:sub} limits each user to their own prefix."],

["A company's root user for an AWS account is currently used for daily administration. What should a solutions architect recommend? (Choose TWO.)",
 ["Enable MFA on the root user", "Create an administrative IAM user or Identity Center user for daily tasks and stop using the root user", "Share the root credentials with the operations team in a password manager", "Create access keys for the root user for automation", "Delete the root user"],
 [0, 1], "Best practice is to protect the root user with MFA, remove any root access keys, and use other identities with least privilege for daily work. The root user cannot be deleted."],

["A security team wants to find S3 buckets, KMS keys, and IAM roles that are shared with principals outside the company's AWS organization. Which service provides this with the LEAST effort?",
 ["Amazon GuardDuty", "IAM Access Analyzer with the organization as the zone of trust", "AWS Trusted Advisor", "Amazon Inspector"],
 1, "IAM Access Analyzer uses automated reasoning on resource-based policies to identify resources shared outside the zone of trust (an account or an organization)."],

["An application on AWS Lambda must write to a specific Amazon SQS queue. How should permissions be granted following least privilege?",
 ["Attach the AdministratorAccess policy to the Lambda execution role", "Grant the Lambda execution role sqs:SendMessage on the ARN of that queue only", "Grant sqs:* on all queues to the execution role", "Store access keys as Lambda environment variables"],
 1, "Least privilege means granting only the actions needed (sqs:SendMessage) on only the required resource (the specific queue ARN) to the function's execution role."],

["A company requires that IAM users can only perform sensitive actions, such as terminating EC2 instances, if they signed in with MFA. How can this be enforced?",
 ["Add a condition using aws:MultiFactorAuthPresent to the policy that allows the sensitive actions", "Enable MFA in the account settings", "Use an SCP that requires a strong password", "Enable AWS CloudTrail"],
 0, "The aws:MultiFactorAuthPresent (or aws:MultiFactorAuthAge) condition key in an IAM policy allows actions only when the request was authenticated with MFA."],

["An external auditing company needs read-only access to resources in a customer's AWS account. The customer wants to prevent the 'confused deputy' problem. What should be included in the IAM role's trust policy?",
 ["A condition requiring sts:ExternalId to match a unique value agreed with the auditor", "A condition on aws:SourceIp", "A permissions boundary", "A requirement for the role to be used only from the console"],
 0, "When a third party assumes a role in your account, an external ID in the trust policy condition makes sure that the role can only be assumed in the context of your engagement, preventing the confused deputy problem."],

["Which type of policy is attached directly to an AWS resource, such as an S3 bucket or SQS queue, and specifies which principals can access it?",
 ["Identity-based policy", "Resource-based policy", "Service control policy", "Session policy"],
 1, "Resource-based policies are attached to resources and include a Principal element. Examples include S3 bucket policies, SQS queue policies, and KMS key policies."],

["A company wants to give temporary access to its AWS account for a contractor for one week. The contractor already has an account at a SAML 2.0 identity provider used by the company. What is the BEST approach?",
 ["Create an IAM user with a password and delete it after a week", "Federate the contractor through the SAML IdP to an IAM role with the needed permissions, and remove the assignment after a week", "Share an existing employee's credentials", "Create root access keys and rotate them after a week"],
 1, "Federating through the existing IdP gives temporary credentials via a role, avoids long-term credentials, and makes access easy to revoke by removing the assignment in the IdP."],

["A company runs containers on Amazon ECS with the EC2 launch type. Each task needs different AWS permissions. What should a solutions architect configure?",
 ["A single EC2 instance role with all permissions needed by all tasks", "An IAM task role for each ECS task definition", "IAM users with keys passed as environment variables", "A security group per task"],
 1, "ECS task roles give each task its own temporary credentials and permissions, independent of the container instance role, which supports least privilege."],

["Pods running in Amazon EKS need to call AWS APIs with permissions that differ per application. Which approach follows best practice?",
 ["Grant all permissions to the worker node instance role", "Use IAM roles for service accounts (IRSA) or EKS Pod Identity to map Kubernetes service accounts to IAM roles", "Mount an access key file in every pod", "Use Kubernetes RBAC only"],
 1, "IRSA and EKS Pod Identity let each Kubernetes service account assume its own IAM role, so pods get only the permissions they need rather than inheriting the node role."],

["An IAM policy contains: Effect Allow, Action s3:GetObject, Resource arn:aws:s3:::reports/*. A user with only this policy tries to list objects in the 'reports' bucket. What happens?",
 ["The list succeeds because GetObject includes listing", "The list is denied because s3:ListBucket on arn:aws:s3:::reports is not granted", "The list succeeds for the first 1,000 objects", "The request is allowed only from the console"],
 1, "s3:ListBucket is a bucket-level action that must be granted on the bucket ARN (arn:aws:s3:::reports), not the object ARN. GetObject only allows reading objects."],

["A company needs to audit which IAM users have not used their access keys in 90 days and remove unused credentials. Which feature helps with the LEAST effort?",
 ["IAM credential report", "Amazon Macie", "AWS Shield", "VPC Flow Logs"],
 0, "The IAM credential report lists all users and the status of their credentials, including when access keys were last used, so unused credentials can be identified and removed."],

["A solutions architect must allow an on-premises server to call AWS APIs without storing long-term access keys on it. Which service supports this?",
 ["IAM Roles Anywhere using X.509 certificates from the company's PKI", "Amazon Cognito user pools", "AWS Directory Service Simple AD", "AWS Certificate Manager public certificates only"],
 0, "IAM Roles Anywhere lets workloads outside AWS obtain temporary credentials for an IAM role by authenticating with X.509 certificates issued by a trusted certificate authority."],

["A company has multiple AWS accounts and wants to centrally create new accounts with preconfigured guardrails, logging, and identity setup. Which service should be used?",
 ["AWS Control Tower", "AWS Config", "AWS Systems Manager", "Amazon Inspector"],
 0, "AWS Control Tower sets up and governs a multi-account landing zone based on best practices, including account factory, guardrails (controls), centralized logging, and IAM Identity Center."],

["Which TWO actions improve the security of IAM users' credentials? (Choose TWO.)",
 ["Enforce a strong password policy for IAM users", "Rotate access keys regularly and remove unused keys", "Embed access keys in source code repositories for convenience", "Use the same IAM user for multiple applications", "Disable AWS CloudTrail to reduce noise"],
 [0, 1], "A strong password policy and regular rotation/removal of access keys reduce the risk of compromised credentials. Keys must never be stored in source code."],

["An S3 bucket policy allows access to a role in another account. The role's identity-based policy does not mention S3. Can the role access the bucket?",
 ["Yes, because for cross-account access only the bucket policy is evaluated", "No, because for cross-account access both the resource-based policy and the identity-based policy in the caller's account must allow the action", "Yes, if the bucket is encrypted with SSE-S3", "No, because cross-account S3 access is not supported"],
 1, "For cross-account requests, the request must be allowed by both the caller account's identity-based policy and the resource owner's resource-based policy."],

["A company wants to grant an IAM user permission to pass only a specific role to Amazon EC2 when launching instances. Which permission is required?",
 ["iam:PassRole on the specific role ARN", "iam:CreateRole", "sts:AssumeRole on the instance", "ec2:AssociateIamInstanceProfile on all roles"],
 0, "To attach a role to a service such as EC2, the user needs iam:PassRole for that role. Scoping it to the specific role ARN prevents privilege escalation through more powerful roles."],

["A company wants to restrict all access to its S3 buckets so that only principals from its own AWS organization can access them, even if a bucket policy is misconfigured to allow others. Which condition key is useful?",
 ["aws:PrincipalOrgID", "aws:SourceVpce", "aws:CurrentTime", "s3:x-amz-acl"],
 0, "The aws:PrincipalOrgID condition key compares the requesting principal's organization ID, so a policy can deny or allow access based on membership in your AWS organization."],

["A company runs a web application that needs a user directory with sign-up, sign-in, password reset, and MFA for millions of customers. Which service should be used?",
 ["AWS IAM users", "Amazon Cognito user pools", "AWS IAM Identity Center", "AWS Directory Service for Microsoft AD"],
 1, "Cognito user pools are a managed customer identity directory with sign-up, sign-in, MFA, account recovery, and social/SAML federation, and they scale to millions of users."],

["An administrator wants AWS CloudTrail to show who assumed a role and what they did. Users assume roles through federation. What should be done to identify the original user in the logs?",
 ["Require a source identity or a meaningful role session name when assuming the role", "Disable federation", "Create one role per user", "Use access keys instead"],
 0, "Setting sts:SourceIdentity or a role session name that contains the user's name allows CloudTrail entries for actions taken with the role to be traced back to the original user."],

["A Lambda function in Account A must be invoked by an Amazon S3 event from a bucket in Account B. What must be configured on the function?",
 ["A resource-based policy on the Lambda function that allows the S3 service principal with the source bucket ARN and source account", "An IAM user in Account B", "A VPC endpoint for Lambda", "The function's execution role must trust Account B"],
 0, "Services invoke Lambda functions based on the function's resource-based policy. It must allow s3.amazonaws.com with conditions on aws:SourceArn and aws:SourceAccount."],

["A company wants to stop any IAM principal in member accounts from disabling AWS CloudTrail or deleting its logs bucket. What is the MOST effective control?",
 ["An SCP that denies cloudtrail:StopLogging, cloudtrail:DeleteTrail, and deletion of the log bucket", "An IAM policy on each user", "Amazon GuardDuty findings", "An S3 lifecycle rule"],
 0, "SCPs apply to every principal in member accounts, including administrators, and are the most effective preventive control to protect security services such as CloudTrail."],

["Which statements about IAM roles are correct? (Choose TWO.)",
 ["Roles provide temporary security credentials when assumed", "Roles have long-term passwords for console sign-in", "A role's trust policy defines who can assume the role", "Roles can only be used by EC2 instances", "A role can be added to an IAM group"],
 [0, 2], "Roles are assumed to obtain temporary credentials, and the trust policy specifies the principals allowed to assume the role. Roles cannot be in groups and are usable by users, services, and federated identities."],

["A company wants to allow developers to manage only EC2 instances that have the tag Team=Blue. How can this be implemented?",
 ["Use an IAM policy with a condition on aws:ResourceTag/Team equal to Blue (attribute-based access control)", "Create a separate AWS account for each instance", "Use security groups named Blue", "Use S3 bucket policies"],
 0, "Attribute-based access control (ABAC) uses tags in policy conditions such as aws:ResourceTag and aws:PrincipalTag to grant permissions based on matching attributes."],

["An organization grows quickly and creates new projects often. It wants to give each project team access to only their own resources without updating policies for every new project. Which strategy scales BEST?",
 ["Role-based access with a new policy per project", "Attribute-based access control that compares principal tags with resource tags", "One administrator role for everyone", "Separate IAM users per resource"],
 1, "ABAC scales because a single policy that compares aws:PrincipalTag/Project with aws:ResourceTag/Project works for new projects without policy changes."],

["A company must make sure no S3 bucket in any account in its organization can ever be made public. Which combination is MOST effective? (Choose TWO.)",
 ["Enable S3 Block Public Access at the account level in every account", "Use an SCP that denies s3:PutAccountPublicAccessBlock changes by member accounts", "Enable S3 Transfer Acceleration", "Enable S3 versioning", "Use Amazon CloudFront signed URLs"],
 [0, 1], "Account-level Block Public Access prevents public bucket policies and ACLs. An SCP that prevents changing the setting stops member account administrators from turning it off."],

["A user receives an 'AccessDenied' error even though their IAM policy allows the action. The account is in AWS Organizations. What is a likely cause?",
 ["An SCP applied to the account or its OU does not allow the action", "The user's password expired", "AWS Shield blocked the request", "The Region is in maintenance"],
 0, "Effective permissions are the intersection of SCPs, permissions boundaries, and identity policies. If an SCP denies or does not allow the action, an identity policy cannot grant it."],

["A company wants to use temporary credentials for a CI/CD pipeline in GitHub Actions to deploy to AWS, without storing access keys in GitHub. What should be configured?",
 ["An IAM OIDC identity provider for GitHub and an IAM role whose trust policy allows the GitHub repository", "An IAM user with keys stored as GitHub secrets", "Root user access keys", "AWS IAM Identity Center user credentials in the workflow"],
 0, "Web identity federation through an OIDC provider allows the pipeline to call sts:AssumeRoleWithWebIdentity and receive short-lived credentials scoped to the trusted repository."],

["What is the maximum effect of a permissions boundary on an IAM role?",
 ["It grants permissions to the role on its own", "It limits the maximum permissions the role's identity-based policies can grant", "It overrides SCPs", "It applies only to resource-based policies"],
 1, "A permissions boundary does not grant permissions by itself. The effective permissions are the intersection of the boundary and the identity-based policies."],

["A company needs to let a partner's AWS account upload files to its S3 bucket, and the company must own the uploaded objects. What is the simplest solution?",
 ["Set S3 Object Ownership to 'Bucket owner enforced' and grant the partner s3:PutObject in the bucket policy", "Require the partner to use the bucket-owner-full-control ACL and leave ACLs enabled", "Give the partner the company's root credentials", "Use S3 Requester Pays"],
 0, "With Object Ownership set to Bucket owner enforced, ACLs are disabled and the bucket owner automatically owns all objects, so cross-account uploads only need a bucket policy."],

["A security engineer wants an automated way to generate least-privilege IAM policies based on the actions a role actually used. Which feature helps?",
 ["IAM Access Analyzer policy generation based on CloudTrail activity", "AWS Trusted Advisor cost checks", "AWS Artifact", "Amazon Detective"],
 0, "IAM Access Analyzer can generate a policy from the actions recorded in CloudTrail for a role, helping refine permissions to least privilege."],

["An application uses an IAM role to access an Amazon RDS for MySQL database. The company wants to avoid database passwords. Which feature supports this?",
 ["IAM database authentication for RDS", "RDS Multi-AZ", "RDS Performance Insights", "Security group references"],
 0, "IAM database authentication lets applications connect to RDS for MySQL or PostgreSQL by using an authentication token generated with IAM credentials instead of a password."],

["A company wants to see which services each IAM role used recently so it can remove unused permissions. Which IAM feature shows this?",
 ["Last accessed information (access advisor)", "Credential report password age", "The IAM policy simulator", "AWS Budgets"],
 0, "IAM last accessed information shows the services and actions a principal used and when, which helps remove unused permissions."],

["A team needs to test whether a new IAM policy would allow a specific API call before deploying it. Which tool should they use?",
 ["IAM policy simulator", "AWS CloudFormation drift detection", "Amazon CloudWatch Logs Insights", "AWS X-Ray"],
 0, "The IAM policy simulator evaluates policies against chosen actions and resources so you can test and troubleshoot permissions without making real calls."],

["A company uses an external SAML 2.0 IdP for workforce users and has a single AWS account. Users need different access levels. Which design is appropriate?",
 ["Create IAM roles for each access level and configure the IdP to send SAML assertions that map groups to these roles", "Create IAM users for each person", "Use Amazon Cognito user pools", "Share a single admin role"],
 0, "SAML 2.0 federation maps IdP groups to IAM roles. Users sign in through the IdP and assume the role that matches their group by using sts:AssumeRoleWithSAML."],

["A company wants to restrict API calls to its S3 bucket so that they only come from its VPC through a gateway endpoint. Which bucket policy condition should be used?",
 ["aws:SourceVpce or aws:SourceVpc", "aws:SourceIp with the VPC CIDR", "aws:Referer", "aws:UserAgent"],
 0, "Requests through a VPC endpoint carry the endpoint ID and VPC ID, so aws:SourceVpce or aws:SourceVpc can be used. aws:SourceIp does not work with private IPs through gateway endpoints."],

["Which credentials does AWS STS return when a role is assumed? (Choose TWO.)",
 ["An access key ID and secret access key", "A session token", "A console password", "An SSH key pair", "An X.509 signing certificate"],
 [0, 1], "STS returns temporary credentials made of an access key ID, a secret access key, and a session token, with an expiration time."],

["A company wants to delegate management of its AWS Organizations policies and accounts to a security team without using the management account for daily work. What should be done?",
 ["Register a member account as a delegated administrator for the relevant services and policies", "Give the security team the management account root credentials", "Move the security team to a new organization", "Use resource-based policies on each account"],
 0, "Delegated administration lets a member account manage organization-wide services (and, with a resource policy, Organizations policies), reducing use of the management account."],

["An application needs short-lived credentials with permissions narrower than the role it assumes, different for each request. How can this be done?",
 ["Pass a session policy when calling AssumeRole", "Create a new IAM role for each request", "Edit the role's policy for every request", "Use a permissions boundary on the trust policy"],
 0, "Session policies passed in AssumeRole further restrict the permissions of that session. The effective permissions are the intersection of the role's policies and the session policy."],

["A company wants employees to be blocked from AWS access automatically when they leave the company and are disabled in the corporate directory. Which approach achieves this?",
 ["Federate access through the corporate IdP or IAM Identity Center instead of creating IAM users", "Create IAM users and run a monthly cleanup script", "Use long-term access keys with expiry reminders", "Rely on password expiry"],
 0, "With federation, access depends on authentication at the corporate IdP. Disabling the user there immediately prevents new AWS sessions, with no IAM users to clean up."],

["A company must allow only HTTPS requests to an S3 bucket. Which bucket policy statement achieves this?",
 ["Deny all S3 actions when aws:SecureTransport is false", "Allow s3:GetObject when aws:SecureTransport is true for Principal *", "Enable default encryption with SSE-S3", "Enable S3 Block Public Access"],
 0, "A Deny statement with the condition aws:SecureTransport = false rejects any request made over plain HTTP, which enforces encryption in transit."],

["An application in one AWS account must publish messages to an SNS topic in another account. Which configurations are needed? (Choose TWO.)",
 ["An SNS topic access policy in the topic's account that allows the publisher's principal", "An IAM policy in the publisher's account that allows sns:Publish on the topic ARN", "VPC peering between the accounts", "A NAT gateway in both accounts", "AWS Direct Connect"],
 [0, 1], "Cross-account access requires both a resource-based policy on the topic allowing the external principal and an identity-based policy for the caller allowing sns:Publish."]
]);
