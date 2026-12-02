// Domain 2: Design Resilient Architectures — decoupling, messaging and workflows
QB.add('Resilient', 'RES', [
["An order processing application receives traffic spikes. The backend sometimes can't keep up, and orders are lost. How can a solutions architect decouple the components so that no orders are lost?",
 ["Put an Amazon SQS queue between the frontend and the backend workers", "Increase the instance size of the backend", "Send orders directly to the database", "Use an ALB between the tiers"],
 0, "An SQS queue buffers messages durably. Workers process at their own pace, and messages stay in the queue until they are processed and deleted."],

["An application requires messages to be processed exactly once and in the exact order they were sent for each customer. Which service should be used?",
 ["Amazon SQS FIFO queue with the customer ID as the message group ID", "Amazon SQS standard queue", "Amazon SNS standard topic", "Amazon Kinesis Data Firehose"],
 0, "FIFO queues provide exactly-once processing and strict ordering within each message group. Using the customer ID as the group allows parallel processing across customers."],

["A worker takes up to 5 minutes to process an SQS message. Messages are being processed twice by different workers. What should be changed?",
 ["Increase the queue's visibility timeout to longer than the maximum processing time", "Decrease the message retention period", "Enable long polling", "Use a smaller message size"],
 0, "If processing takes longer than the visibility timeout, the message becomes visible again and another worker receives it. The timeout should be longer than processing time."],

["Some messages in an SQS queue always fail processing because of malformed data and keep returning to the queue. How should this be handled?",
 ["Configure a dead-letter queue with a maxReceiveCount redrive policy", "Delete the queue", "Increase the visibility timeout to 12 hours", "Use short polling"],
 0, "A DLQ receives messages that fail processing more than maxReceiveCount times, so they can be analyzed without blocking other messages."],

["A company wants to reduce the number of empty responses and the cost of polling an SQS queue that receives messages infrequently. What should be done?",
 ["Enable long polling by setting ReceiveMessageWaitTimeSeconds up to 20 seconds", "Use short polling every 100 ms", "Increase the visibility timeout", "Use a FIFO queue"],
 0, "Long polling waits for messages to arrive (up to 20 seconds), reducing empty responses and API costs."],

["An e-commerce application must send each new order event to three independent systems: inventory, billing, and analytics, each processing at its own pace. Which design fits BEST?",
 ["Publish to an SNS topic that fans out to three SQS queues, one per system", "Write to a single SQS queue read by all three systems", "Have the frontend call each system synchronously", "Store orders in S3 and have each system list the bucket"],
 0, "The SNS-to-SQS fan-out pattern delivers a copy of each message to multiple queues, so each consumer processes independently and durably."],

["Which statements about Amazon SQS standard queues are correct? (Choose TWO.)",
 ["They offer nearly unlimited throughput", "They provide at-least-once delivery, so consumers should be idempotent", "They guarantee strict ordering", "They guarantee exactly-once delivery", "They limit throughput to 300 messages per second"],
 [0, 1], "Standard queues give nearly unlimited throughput with at-least-once delivery and best-effort ordering. Consumers should handle duplicates."],

["A company wants to trigger different targets (Lambda, Step Functions, SQS) based on the content of events from its own applications, SaaS partners, and AWS services, with filtering rules. Which service is designed for this?",
 ["Amazon EventBridge", "Amazon SQS", "Amazon Kinesis Data Streams", "AWS Batch"],
 0, "EventBridge is a serverless event bus with content-based rules that route events from AWS services, custom applications, and SaaS partners to many targets."],

["A business process has multiple steps with retries, error handling, parallel branches, and a human approval step that may take days. Which service should orchestrate it?",
 ["AWS Step Functions Standard workflows", "Amazon SQS", "Amazon SNS", "AWS Lambda alone with sleep calls"],
 0, "Step Functions Standard workflows support long-running executions (up to one year), retries, catch blocks, parallel states, and callback patterns for human approval."],

["A company processes millions of short-lived events per second with a workflow of a few Lambda steps that complete in seconds. Cost is a concern. Which Step Functions type should be used?",
 ["Express workflows", "Standard workflows", "Activity tasks", "Map state in Standard mode only"],
 0, "Express workflows are designed for high-volume, short-duration (up to 5 minutes) workloads and are billed by executions, duration, and memory."],

["A company needs to collect clickstream data from thousands of producers in real time, keep it for 7 days, and allow multiple consumer applications to read and replay the same data independently. Which service fits?",
 ["Amazon Kinesis Data Streams", "Amazon SQS standard queue", "Amazon SNS", "Amazon S3 event notifications"],
 0, "Kinesis Data Streams stores ordered records for a retention period (up to 365 days), and multiple consumers can read and replay data independently."],

["An application uses SQS and a fleet of EC2 workers in an Auto Scaling group. Which metric is BEST for scaling the workers?",
 ["Backlog per instance (ApproximateNumberOfMessagesVisible divided by the number of instances)", "CPU of the producer", "Network in of the ALB", "Number of SNS topics"],
 0, "Scaling on backlog per instance matches capacity to the amount of queued work and acceptable latency."],

["A company migrates an on-premises application that uses Apache ActiveMQ with JMS and AMQP. It wants a managed broker with minimal code changes. Which service should be used?",
 ["Amazon MQ", "Amazon SQS", "Amazon SNS", "Amazon Kinesis Data Streams"],
 0, "Amazon MQ is a managed message broker for Apache ActiveMQ and RabbitMQ that supports standard protocols such as JMS, AMQP, MQTT, and STOMP."],

["An Amazon MQ broker must stay available if an AZ fails. Which deployment should be used?",
 ["An active/standby broker deployment across two AZs (or a RabbitMQ cluster deployment)", "A single-instance broker", "A broker in a public subnet", "A broker with a larger instance size"],
 0, "Active/standby (ActiveMQ) and cluster (RabbitMQ) deployments span multiple AZs for high availability."],

["A Lambda function processes messages from an SQS queue. When one message in a batch fails, the whole batch is retried, causing duplicates. What should be configured?",
 ["Enable partial batch responses (ReportBatchItemFailures) in the event source mapping", "Increase the batch size", "Use a FIFO topic", "Disable the dead-letter queue"],
 0, "With ReportBatchItemFailures, the function returns the IDs of failed messages, and only those messages become visible again."],

["SNS messages to a subscribed Lambda function sometimes fail because of a downstream outage. The company does not want to lose these messages. What should be configured?",
 ["A dead-letter queue (SQS) for the SNS subscription, or an SQS queue between SNS and Lambda", "Increase the SNS message size", "Use SNS SMS delivery", "Remove the subscription"],
 0, "SNS subscriptions support redrive policies to an SQS DLQ for messages that can't be delivered after retries. Putting an SQS queue between SNS and Lambda also adds buffering."],

["A company sends event notifications to subscribers. Each subscriber only wants certain event types (for example, orders over $100). How can this be done without creating many topics?",
 ["Use SNS subscription filter policies", "Create one topic per event type and value", "Have subscribers filter all messages in code", "Use SQS short polling"],
 0, "SNS filter policies on subscriptions deliver only messages whose attributes (or body) match, so one topic can serve many filtered subscribers."],

["Which statements about Amazon SNS FIFO topics are correct? (Choose TWO.)",
 ["They provide strict ordering and deduplication of messages", "They can deliver to SQS FIFO queues", "They can deliver SMS and email messages", "They have unlimited throughput with no ordering", "They deliver only to HTTP endpoints"],
 [0, 1], "SNS FIFO topics provide ordering and deduplication and fan out to SQS FIFO (and standard) queues."],

["A company wants a scheduled job to run every 15 minutes to invoke a Lambda function. What is the simplest serverless solution?",
 ["Amazon EventBridge Scheduler (or an EventBridge scheduled rule)", "A cron job on an EC2 instance", "An SQS delay queue", "A Step Functions Wait state that loops forever"],
 0, "EventBridge Scheduler and scheduled rules invoke targets such as Lambda on a cron or rate schedule without servers."],

["An application publishes events that must be archived and replayable later if a downstream bug corrupts data. Which EventBridge feature supports this?",
 ["Event archive and replay", "Schema registry", "API destinations", "Input transformers"],
 0, "EventBridge can archive events matching a pattern and replay them later to a bus."],

["A company must integrate events from a SaaS application, such as Zendesk or Datadog, into its AWS workflows without polling. What should be used?",
 ["EventBridge partner event sources", "SQS with a cron job", "Kinesis Data Firehose", "AWS Direct Connect"],
 0, "EventBridge partner event sources deliver events from integrated SaaS providers directly to an event bus in your account."],

["A video processing application uses a queue. Large jobs should be handled before small ones. SQS does not support priorities. What is the common solution?",
 ["Use separate queues for each priority and have workers poll the high-priority queue first", "Use message timers", "Use a FIFO queue", "Use SNS filter policies"],
 0, "Priority is implemented by using multiple queues and having consumers check higher-priority queues first or assigning more workers to them."],

["A message must not be delivered to consumers until 10 minutes after it is sent. Which SQS feature should be used?",
 ["Delay queues or per-message timers", "Visibility timeout", "Long polling", "Dead-letter queues"],
 0, "Delay queues postpone delivery of all new messages (up to 15 minutes). Message timers set the delay for individual messages on standard queues."],

["An application needs to send messages larger than 1 MiB through SQS. What is the recommended approach?",
 ["Store the payload in Amazon S3 and send a reference in the message (for example, with the Extended Client Library)", "Split the message into many queues", "Use SNS instead", "Compress the message to under 1 KB"],
 0, "The SQS maximum message size is 1 MiB (previously 256 KB). For larger payloads, store the data in S3 and send a pointer, which the Extended Client Library handles automatically."],

["Which TWO benefits does loose coupling provide in a distributed architecture? (Choose TWO.)",
 ["Failures in one component are less likely to cascade to others", "Components can scale independently", "All components must be deployed together", "Synchronous calls between every component", "Lower durability of messages"],
 [0, 1], "Loose coupling isolates failures and lets each component scale and evolve independently."],

["A company wants Amazon S3 uploads to trigger processing by multiple consumers with filtering by object key suffix and routing to different targets. Which approach is MOST flexible?",
 ["Enable S3 event delivery to Amazon EventBridge and create rules for each consumer", "Use one S3 event notification to a single Lambda function", "Have consumers list the bucket every minute", "Use S3 Inventory"],
 0, "With EventBridge enabled for S3, you can create multiple rules with advanced filtering and many target types for the same events."],

["A serverless application calls a third-party API that sometimes times out. The company wants automatic retries with exponential backoff and a fallback path. Which service provides this with minimal code?",
 ["AWS Step Functions with Retry and Catch fields", "Amazon SNS", "Amazon CloudFront", "Amazon S3"],
 0, "Step Functions states support Retry with backoff rates and Catch to route errors to fallback states."],

["A Kinesis Data Streams consumer falls behind because one shard receives most of the traffic. What is the likely cause and fix?",
 ["A hot partition key; use a partition key with higher cardinality to spread records across shards", "Too many shards; merge shards", "The retention period is too long", "Enhanced fan-out is enabled"],
 0, "Records are routed to shards by partition key. Low-cardinality keys create hot shards. Better keys distribute load."],

["Multiple consumer applications read the same Kinesis data stream and compete for the 2 MB/s per-shard read throughput. What feature gives each consumer dedicated throughput?",
 ["Enhanced fan-out", "Shard splitting only", "Kinesis Data Firehose", "Longer retention"],
 0, "Enhanced fan-out gives each registered consumer its own 2 MB/s per shard with push delivery over HTTP/2."],

["A company needs a fully managed Apache Kafka service for an existing Kafka-based streaming application. Which service should be used?",
 ["Amazon MSK (Managed Streaming for Apache Kafka)", "Amazon SQS", "Amazon MQ", "Amazon SNS"],
 0, "Amazon MSK runs fully managed Apache Kafka clusters (provisioned or serverless) that are compatible with existing Kafka clients."],

["An application must send transactional emails, SMS text messages, and mobile push notifications to users. Which service supports all of these delivery types?",
 ["Amazon SNS (with Amazon SES or End User Messaging for advanced email/SMS needs)", "Amazon SQS", "Amazon Kinesis", "AWS Step Functions"],
 0, "SNS supports application-to-person delivery including SMS, email, and mobile push, as well as application-to-application delivery."],

["A company has a synchronous chain: API → Service A → Service B → Service C. A failure in C causes timeouts all the way back to the user. How can resilience be improved?",
 ["Make the calls asynchronous using queues or events between services and return an accepted response to the user", "Add more retries everywhere synchronously", "Merge all services into one instance", "Increase API Gateway timeouts to 10 minutes"],
 0, "Asynchronous communication through queues or events stops failures from propagating and lets each service retry independently."],

["An application must process SQS FIFO messages faster. Throughput is limited because all messages use the same message group ID. What should be done?",
 ["Use more distinct message group IDs (for example, per customer) so messages can be processed in parallel", "Switch to short polling", "Increase the message retention", "Reduce the visibility timeout to 0"],
 0, "FIFO ordering applies within a message group. Multiple group IDs allow parallel processing while keeping order per group. High-throughput mode increases limits further."],

["A company wants to connect an SQS queue directly to a Step Functions workflow with filtering and enrichment, without writing glue Lambda code. Which service fits?",
 ["Amazon EventBridge Pipes", "Amazon SNS", "Amazon AppFlow", "AWS Glue"],
 0, "EventBridge Pipes connects sources (SQS, Kinesis, DynamoDB Streams, and others) to targets with optional filtering, enrichment, and transformation."],

["Which TWO services can buffer requests to protect a database from write spikes? (Choose TWO.)",
 ["Amazon SQS", "Amazon Kinesis Data Streams", "Amazon CloudFront", "Amazon Route 53", "AWS WAF"],
 [0, 1], "Queues and streams absorb bursts so consumers write to the database at a controlled rate."],

["A company processes uploaded files with Lambda. During peaks, the database behind the function gets overloaded by too many concurrent connections. What can limit the load? (Choose TWO.)",
 ["Set reserved concurrency on the function to cap concurrent executions", "Put an SQS queue in front and configure maximum concurrency on the event source mapping", "Increase the Lambda memory", "Remove the dead-letter queue", "Use larger S3 objects"],
 [0, 1], "Reserved concurrency and SQS event source maximum concurrency limit how many function instances run at once, protecting downstream resources. RDS Proxy can also pool connections."],

["An application uses SQS. The team wants to make sure that a message is processed by exactly one worker at a time. Which mechanism provides this?",
 ["The visibility timeout hides a received message from other consumers until it is deleted or the timeout expires", "Long polling", "Message attributes", "Delay queues"],
 0, "When a consumer receives a message, it becomes invisible to others for the visibility timeout, so typically only one consumer processes it at a time."],

["A company's EventBridge rule target (an API in another system) is sometimes unavailable. Events must not be lost. What should be configured on the target?",
 ["A retry policy and a dead-letter queue (SQS) for the rule target", "A larger event bus", "Archive with no retries", "A second AWS account"],
 0, "EventBridge targets support retry policies (up to 24 hours) and DLQs for events that cannot be delivered."],

["A media company uses Step Functions to process thousands of files in S3 in parallel, with each file handled by a Lambda function. Which feature handles this at scale?",
 ["Distributed Map state", "Choice state", "Wait state", "Pass state"],
 0, "Distributed Map runs up to 10,000 parallel child executions and can iterate over objects in S3, which suits large-scale parallel processing."],

["A company wants to send events from AWS to an external HTTP endpoint (such as a SaaS webhook) with rate limiting and authorization, without code. Which EventBridge feature fits?",
 ["API destinations", "Schema registry", "Global endpoints", "Archive"],
 0, "API destinations let EventBridge call HTTP endpoints as rule targets, with connections that manage authorization and invocation rate limits."],

["An application must survive the loss of an entire Region for its event bus. Which EventBridge feature helps?",
 ["Global endpoints with failover to a secondary Region", "Archive and replay only", "Schema discovery", "Input transformers"],
 0, "EventBridge global endpoints route events to a secondary Region's event bus when a Route 53 health check indicates the primary Region is unhealthy."],

["A team wants to decouple a monolith gradually. They want to route some traffic to new microservices while the rest goes to the monolith. Which pattern helps?",
 ["The strangler fig pattern, using an ALB or API Gateway to route specific paths to new services", "A big-bang rewrite", "Moving everything to one larger instance", "Using a NAT gateway"],
 0, "The strangler fig pattern replaces functionality incrementally by routing selected requests to new services until the monolith can be retired."],

["Which messaging services are push-based (deliver to subscribers) rather than pull-based (consumers poll)? (Choose TWO.)",
 ["Amazon SNS", "Amazon EventBridge", "Amazon SQS", "Amazon Kinesis Data Streams with standard consumers", "Amazon MQ queues polled by clients"],
 [0, 1], "SNS and EventBridge push messages to targets. SQS and standard Kinesis consumers poll for data."],

["A company stores IoT sensor events in Kinesis Data Streams and needs them delivered to Amazon S3 in batches, in Parquet format, with no custom code. What should be used?",
 ["Amazon Data Firehose with format conversion, reading from the stream", "A Lambda function per record", "SQS with a cron job", "Amazon SNS"],
 0, "Data Firehose can read from Kinesis Data Streams, buffer data, convert JSON to Parquet or ORC using a Glue schema, and deliver to S3."],

["An SQS queue is used by a Lambda function. The queue's visibility timeout should be set relative to the function's timeout. What is the recommendation?",
 ["Set the visibility timeout to at least six times the function timeout", "Set it equal to half the function timeout", "Set it to 0", "It doesn't matter"],
 0, "AWS recommends a visibility timeout of at least six times the function timeout to allow for retries and throttling with the event source mapping."],

["An application publishes order events to Amazon SNS. A new analytics team wants to receive the same events in their own account. What should be done?",
 ["Add a cross-account SQS queue subscription, allowed by the topic policy and the queue policy", "Create a second application that re-publishes events", "Share access keys", "Use VPC peering"],
 0, "SNS supports cross-account subscriptions when the topic policy allows the subscribing account and the SQS queue policy allows the topic to send messages."],

["A long-running batch job can take several hours. It should continue processing after failures without reprocessing completed items. What design supports this?",
 ["Break the job into small idempotent tasks tracked through a queue or Step Functions, with checkpoints", "Run the whole job in one Lambda function", "Run on a single Spot Instance without checkpoints", "Restart from the beginning on any error"],
 0, "Splitting work into idempotent units with checkpointing lets the job resume from where it stopped after failures."],

["Which TWO statements describe idempotency in distributed systems? (Choose TWO.)",
 ["Performing the same operation more than once has the same effect as performing it once", "It allows safe retries when delivery is at-least-once", "It requires FIFO queues", "It prevents all failures", "It means operations must be synchronous"],
 [0, 1], "Idempotent operations can be retried safely, which is important with at-least-once messaging such as SQS standard queues."]
]);
