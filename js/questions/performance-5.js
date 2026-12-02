// Domain 3: Design High-Performing Architectures — data ingestion, streaming and analytics
QB.add('Performance', 'PERF', [
["A company wants to load streaming data into Amazon S3, Amazon Redshift, and Amazon OpenSearch Service with automatic batching, compression, and no servers to manage. Which service should be used?",
 ["Amazon Data Firehose", "Amazon Kinesis Data Streams with custom consumers on EC2", "Amazon SQS", "AWS Batch"],
 0, "Amazon Data Firehose (formerly Kinesis Data Firehose) is a fully managed delivery service that buffers, transforms, and loads streaming data into destinations such as S3, Redshift, OpenSearch, and HTTP endpoints."],

["A company needs to analyze streaming data in real time with SQL or Apache Flink to detect anomalies within seconds. Which service should be used?",
 ["Amazon Managed Service for Apache Flink", "Amazon Athena", "AWS Glue batch jobs", "Amazon Redshift COPY"],
 0, "Amazon Managed Service for Apache Flink processes streaming data in real time using Flink applications (including Flink SQL)."],

["A company wants to run ad hoc SQL queries on data in S3 without managing any infrastructure and pay per query. Which service should be used?",
 ["Amazon Athena", "Amazon Redshift provisioned", "Amazon EMR on EC2", "Amazon RDS"],
 0, "Athena is serverless, queries data in S3 with standard SQL, and charges by the amount of data scanned."],

["A company needs to discover the schema of data in S3 and create tables in a central metadata catalog used by Athena, EMR, and Redshift Spectrum. Which service should be used?",
 ["AWS Glue Data Catalog with Glue crawlers", "Amazon Macie", "AWS Config", "Amazon Inspector"],
 0, "Glue crawlers infer schemas and populate the Glue Data Catalog, a central metadata repository shared by analytics services."],

["A company needs a serverless ETL service to transform data from S3 and JDBC sources using Apache Spark. Which service fits?",
 ["AWS Glue ETL jobs", "Amazon Kinesis Data Streams", "Amazon SNS", "Amazon CloudFront"],
 0, "AWS Glue runs serverless Spark (and Python shell) ETL jobs with automatic scaling and integration with the Data Catalog."],

["A company wants to build a data lake on S3 with centralized, fine-grained permissions at the database, table, column, and row level for multiple analytics services. Which service should be used?",
 ["AWS Lake Formation", "Amazon Macie", "AWS IAM Identity Center only", "Amazon S3 Inventory"],
 0, "Lake Formation simplifies building data lakes and provides centralized fine-grained access control integrated with Athena, Redshift Spectrum, EMR, and Glue."],

["Business users need interactive dashboards and visualizations from data in Redshift, Athena, and S3, with natural language questions. Which service should be used?",
 ["Amazon QuickSight", "Amazon CloudWatch dashboards", "AWS Glue DataBrew", "Amazon OpenSearch Service only"],
 0, "Amazon QuickSight is a serverless BI service for dashboards and visualizations, with natural language Q&A features."],

["A data analyst wants to clean and normalize data visually with more than 250 built-in transformations, without writing code. Which service should be used?",
 ["AWS Glue DataBrew", "AWS Glue ETL with PySpark", "Amazon EMR", "Amazon Athena"],
 0, "Glue DataBrew is a visual data preparation tool with many prebuilt transformations, for analysts who don't write code."],

["A company collects application logs and needs to search them in near real time and visualize them in dashboards. Which architecture fits BEST?",
 ["Stream logs with Amazon Data Firehose to Amazon OpenSearch Service and use OpenSearch Dashboards", "Store logs in RDS and query with SQL", "Store logs in S3 Glacier and query weekly", "Send logs to SQS only"],
 0, "Firehose can deliver logs to OpenSearch Service, which indexes them for fast search and visualization."],

["Which statements about Kinesis Data Streams capacity are correct in provisioned mode? (Choose TWO.)",
 ["Each shard supports up to 1 MB/s or 1,000 records/s for writes", "Each shard supports up to 2 MB/s for reads shared by standard consumers", "Each shard supports unlimited writes", "Capacity is managed automatically in provisioned mode", "Shards cannot be split"],
 [0, 1], "In provisioned mode, each shard supports 1 MB/s (1,000 records/s) in and 2 MB/s out. On-demand mode manages capacity automatically."],

["A company's streaming workload on Kinesis Data Streams has unpredictable traffic, and the team does not want to manage shards. What should be used?",
 ["Kinesis Data Streams on-demand capacity mode", "Provisioned mode with manual shard splitting", "Amazon SQS FIFO", "Amazon SNS"],
 0, "On-demand mode scales stream capacity automatically based on observed throughput."],

["A company wants to stream change data from its relational database to a data lake in near real time. Which service can capture ongoing changes (CDC)?",
 ["AWS Database Migration Service with CDC", "AWS Snowball", "Amazon S3 Batch Operations", "Amazon CloudFront"],
 0, "DMS supports change data capture to replicate ongoing changes to targets such as S3, Kinesis, or Redshift."],

["A company runs Spark jobs only a few times a day and does not want to manage clusters. Which option fits BEST?",
 ["Amazon EMR Serverless", "Amazon EMR on long-running EC2 clusters", "Amazon EC2 with self-managed Spark", "Amazon RDS"],
 0, "EMR Serverless runs Spark and Hive applications without managing clusters and automatically scales resources per job."],

["A company runs an EMR cluster for nightly batch jobs. How can it reduce cost while keeping performance? (Choose TWO.)",
 ["Use Spot Instances for task nodes", "Use transient clusters that terminate after the jobs finish", "Use On-Demand instances for every node 24/7", "Store all data on master node instance store", "Use a larger master node only"],
 [0, 1], "Spot task nodes and transient clusters reduce costs. Core nodes holding HDFS data are better on On-Demand or Reserved capacity."],

["A company needs to ingest data from SaaS applications such as Salesforce and ServiceNow into S3 and Redshift on a schedule without code. Which service should be used?",
 ["Amazon AppFlow", "AWS DataSync", "AWS Snowball", "Amazon MQ"],
 0, "Amazon AppFlow securely transfers data between SaaS applications and AWS services, with filtering and transformations."],

["A company wants to transform records in Amazon Data Firehose before delivery, for example to convert log formats. What should be used?",
 ["A Lambda function for data transformation in the Firehose stream", "An SQS queue", "Amazon Athena", "Route 53"],
 0, "Firehose can invoke a Lambda function to transform incoming records before delivering them."],

["An analytics team runs the same complex Athena queries repeatedly on the same data. What can reduce cost and improve performance? (Choose TWO.)",
 ["Enable query result reuse in Athena", "Partition and compress the data in columnar format", "Use S3 Glacier Deep Archive for the data", "Store data as uncompressed JSON", "Run queries with SELECT * every time"],
 [0, 1], "Query result reuse returns cached results for identical queries, and partitioning plus columnar formats reduce data scanned."],

["Which data format is BEST for analytical queries that read a few columns from wide tables in S3?",
 ["Apache Parquet", "CSV", "JSON lines", "XML"],
 0, "Parquet is a columnar format with compression, so queries read only the needed columns."],

["A company wants Redshift to load data continuously from Kinesis Data Streams with low latency and no intermediate S3 staging. Which feature should be used?",
 ["Redshift streaming ingestion", "COPY from S3 every hour", "Redshift Spectrum", "Redshift snapshots"],
 0, "Redshift streaming ingestion reads directly from Kinesis Data Streams and MSK into materialized views with low latency."],

["A company needs to run machine learning models to detect fraud in real-time transactions. Which managed service can host the model for low-latency inference?",
 ["Amazon SageMaker AI real-time endpoints", "Amazon Athena", "AWS Glue", "Amazon QuickSight"],
 0, "SageMaker AI real-time endpoints host trained models behind HTTPS endpoints with auto scaling for low-latency predictions."],

["A company wants to extract text, forms, and tables from scanned documents automatically. Which service should be used?",
 ["Amazon Textract", "Amazon Rekognition", "Amazon Comprehend", "Amazon Polly"],
 0, "Textract uses ML to extract printed and handwritten text, forms, and tables from documents."],

["A company needs to analyze customer reviews to find sentiment and key phrases. Which service should be used?",
 ["Amazon Comprehend", "Amazon Textract", "Amazon Transcribe", "Amazon Translate"],
 0, "Comprehend is a natural language processing service that finds sentiment, entities, key phrases, and topics in text."],

["A company wants to identify objects and faces in images uploaded to S3 and detect unsafe content. Which service should be used?",
 ["Amazon Rekognition", "Amazon Comprehend", "Amazon Kendra", "Amazon Lex"],
 0, "Rekognition analyzes images and videos to detect objects, faces, text, and inappropriate content."],

["Which TWO services convert between speech and text? (Choose TWO.)",
 ["Amazon Transcribe (speech to text)", "Amazon Polly (text to speech)", "Amazon Rekognition", "Amazon Textract", "Amazon Kendra"],
 [0, 1], "Transcribe converts speech to text, and Polly converts text to lifelike speech."],

["A company wants to build a generative AI chatbot using foundation models through an API, without managing infrastructure, and with its own documents for retrieval. Which service should be used?",
 ["Amazon Bedrock with Knowledge Bases", "Amazon Rekognition", "AWS Glue", "Amazon Athena"],
 0, "Amazon Bedrock provides managed access to foundation models through an API, and Knowledge Bases add retrieval-augmented generation from company data."],

["A company wants an intelligent enterprise search across documents stored in S3, SharePoint, and other sources, using natural language questions. Which service fits?",
 ["Amazon Kendra", "Amazon Athena", "Amazon Redshift", "Amazon DocumentDB"],
 0, "Amazon Kendra is an ML-powered enterprise search service with connectors to many data sources."],

["A company needs to build a conversational interface (chatbot) with voice and text for its contact center. Which service should be used?",
 ["Amazon Lex", "Amazon Polly only", "Amazon Comprehend only", "Amazon Translate"],
 0, "Amazon Lex builds conversational interfaces with automatic speech recognition and natural language understanding."],

["A company wants to personalize product recommendations for users on its website using its interaction data, without ML expertise. Which service should be used?",
 ["Amazon Personalize", "Amazon Forecast", "Amazon Textract", "Amazon Kendra"],
 0, "Amazon Personalize creates real-time personalized recommendations from user interaction data."],

["A company processes clickstream events and needs both real-time dashboards and long-term storage for batch analytics. Which architecture is MOST suitable?",
 ["Kinesis Data Streams feeding Managed Service for Apache Flink for real-time metrics, and Data Firehose to S3 for batch analytics with Athena", "Store events in RDS and run reports nightly", "Send events to SNS email subscriptions", "Use S3 Glacier only"],
 0, "A streaming pipeline with real-time processing plus delivery to S3 supports both immediate insights and historical analysis."],

["A company needs to collect data from millions of IoT devices using MQTT and route messages to other AWS services. Which service should be used?",
 ["AWS IoT Core", "Amazon SQS", "AWS Direct Connect", "Amazon Lightsail"],
 0, "AWS IoT Core connects devices using MQTT, HTTPS, and WebSockets and routes messages to services with rules."],

["A company runs a nightly ETL job with Glue that processes only new files in S3. How can it avoid reprocessing old data?",
 ["Enable Glue job bookmarks", "Use S3 Inventory", "Use Athena workgroups", "Use S3 versioning"],
 0, "Glue job bookmarks track previously processed data so subsequent runs only process new data."],

["A company needs a real-time data streaming platform for an existing Kafka application with minimal operations and automatic scaling. Which option fits BEST?",
 ["Amazon MSK Serverless", "Self-managed Kafka on EC2", "Amazon SQS standard", "Amazon SNS"],
 0, "MSK Serverless runs Kafka without capacity management, scaling automatically."],

["A company wants to query data across S3, RDS, DynamoDB, and on-premises databases using a single SQL query. Which feature can do this?",
 ["Amazon Athena federated query", "S3 Select", "Redshift snapshots", "Glue DataBrew"],
 0, "Athena federated query uses data source connectors to run SQL queries across many data sources, not only S3."],

["Which TWO actions speed up data loading into Amazon Redshift from S3? (Choose TWO.)",
 ["Use the COPY command to load in parallel from multiple files", "Split input data into multiple files, ideally a multiple of the number of slices", "Use single-row INSERT statements", "Load one very large uncompressed file", "Disable compression"],
 [0, 1], "COPY loads data in parallel across slices. Splitting data into multiple, evenly sized compressed files maximizes parallelism."],

["A company has a data lake and wants transactional tables with ACID updates, deletes, and time travel on S3 for analytics. Which table format is supported by Athena, Glue, and EMR for this?",
 ["Apache Iceberg (for example, with Amazon S3 Tables)", "CSV", "Plain JSON", "XML"],
 0, "Apache Iceberg tables support ACID transactions, schema evolution, and time travel. S3 Tables offer managed Iceberg storage with automatic maintenance."],

["A company streams video from cameras for real-time analysis with ML. Which service ingests and stores video streams?",
 ["Amazon Kinesis Video Streams", "Amazon Kinesis Data Firehose", "Amazon SQS", "Amazon S3 Transfer Acceleration"],
 0, "Kinesis Video Streams securely ingests, stores, and processes video from devices for analytics and ML."],

["A company wants its Athena users to be limited in how much data each team can scan per query, and to separate query history and costs by team. What should be used?",
 ["Athena workgroups with data usage controls", "S3 bucket policies", "Glue job bookmarks", "Redshift WLM"],
 0, "Athena workgroups separate users and queries, set per-query data scan limits, and track costs per workgroup."],

["A company needs a fully managed OpenSearch environment with no clusters to size for unpredictable log analytics workloads. Which option fits?",
 ["Amazon OpenSearch Serverless", "OpenSearch on EC2", "Amazon RDS", "Amazon Neptune"],
 0, "OpenSearch Serverless automatically provisions and scales compute for indexing and search."],

["A company processes streaming data with Lambda from a Kinesis Data Stream and the function can't keep up. Which settings can increase processing throughput? (Choose TWO.)",
 ["Increase the parallelization factor of the event source mapping", "Increase the batch size (and batch window) as appropriate", "Reduce the number of shards", "Decrease Lambda memory", "Disable retries"],
 [0, 1], "The parallelization factor allows up to 10 concurrent batches per shard, and larger batches improve throughput. Adding shards also helps."],

["A company uses QuickSight dashboards that query Athena. Dashboards are slow for many users. Which feature improves dashboard performance?",
 ["Import data into QuickSight SPICE", "Use S3 Glacier", "Use smaller Athena workgroups", "Enable S3 versioning"],
 0, "SPICE is QuickSight's in-memory engine, which speeds up dashboards and reduces queries to the source."],

["A company needs to move data from on-premises Hadoop HDFS to S3 for a data lake with scheduling and data integrity checks. Which service should be used?",
 ["AWS DataSync", "Amazon AppFlow", "AWS Snowcone only", "Amazon Kinesis Video Streams"],
 0, "DataSync supports HDFS as a source location and transfers data to S3 with integrity validation and scheduling."],

["A company's EMR jobs read the same data repeatedly from S3. Which choices improve performance? (Choose TWO.)",
 ["Use columnar formats and partitioning in S3", "Use instance types with enough memory to cache data and appropriate storage", "Copy data to S3 Glacier first", "Use a single core node", "Use uncompressed text files"],
 [0, 1], "Efficient data formats and right-sized instances improve EMR job performance."],

["Which service lets data scientists build, train, and deploy ML models with managed infrastructure and notebooks?",
 ["Amazon SageMaker AI", "Amazon Athena", "AWS Glue DataBrew", "Amazon QuickSight"],
 0, "SageMaker AI provides tools to build, train, tune, and deploy ML models at scale."],

["A company needs real-time anomaly detection and alerting on business metrics, such as sudden drops in revenue, without building models. Which approach fits on AWS?",
 ["Use CloudWatch anomaly detection or QuickSight ML insights on the metrics", "Use S3 Inventory", "Use AWS Backup", "Use Route 53 health checks"],
 0, "CloudWatch anomaly detection and QuickSight ML-powered insights detect anomalies in metrics without custom models. (Amazon Lookout for Metrics has been retired.)"],

["A company wants to send data from Kinesis Data Streams to multiple destinations in real time: an S3 archive and an OpenSearch index. What is the simplest design?",
 ["Create two Data Firehose streams, each reading from the Kinesis data stream and delivering to one destination", "Write a custom EC2 consumer for each", "Use SNS email", "Use S3 replication"],
 0, "Multiple Firehose streams can use the same Kinesis data stream as a source and deliver to different destinations."],

["A company runs analytics on a data lake and wants to share live data with another AWS account without copying it. Which feature supports this?",
 ["Lake Formation cross-account data sharing (or Redshift data sharing)", "Copying data to a new bucket nightly", "Emailing CSV exports", "S3 Glacier Vault Lock"],
 0, "Lake Formation and Redshift data sharing let other accounts query shared data in place without copying it."],

["Which TWO services are serverless options for running SQL analytics? (Choose TWO.)",
 ["Amazon Athena", "Amazon Redshift Serverless", "Amazon EMR on EC2", "Self-managed Presto on EC2", "Amazon RDS provisioned"],
 [0, 1], "Athena and Redshift Serverless run SQL analytics without managing servers or clusters."],

["A company needs to ingest, process, and analyze log data with minimal latency for security monitoring, and keep 1 year of searchable history at low cost. Which OpenSearch Service features help with cost? (Choose TWO.)",
 ["UltraWarm storage for older indexes", "Cold storage for rarely queried data", "Storing all data on hot nodes only", "Disabling index lifecycle management", "Using the largest instance types for all data"],
 [0, 1], "UltraWarm and cold storage tiers store older data at lower cost, with Index State Management moving data between tiers."],

["A company needs to forecast product demand using historical sales data. Which approach is recommended on AWS now that Amazon Forecast is closed to new customers?",
 ["Use Amazon SageMaker AI Canvas (time series forecasting) or SageMaker AI", "Use Amazon Polly", "Use Amazon Rekognition", "Use AWS Backup"],
 0, "SageMaker AI Canvas offers no-code time series forecasting and is the recommended path for new forecasting workloads."]
]);
