// Domain 3: Design High-Performing Architectures — databases and caching
QB.add('Performance', 'PERF', [
["A reporting workload runs heavy read queries against a production RDS for MySQL database and slows down the application. What is the simplest way to offload these reads?",
 ["Create an RDS read replica and point reporting queries to it", "Enable Multi-AZ and read from the standby", "Increase the backup retention period", "Move the database to a larger EBS volume"],
 0, "Read replicas use asynchronous replication and can serve read-only traffic, offloading the primary. A Multi-AZ instance standby cannot serve reads."],

["An application needs a key-value database with single-digit millisecond performance at any scale and no servers to manage. Which service should be used?",
 ["Amazon DynamoDB", "Amazon RDS for MySQL", "Amazon Redshift", "Amazon Neptune"],
 0, "DynamoDB is a serverless NoSQL key-value and document database with consistent single-digit millisecond latency at any scale."],

["A DynamoDB table serves a read-heavy application that needs microsecond read latency for frequently read items. What should be added with minimal application changes?",
 ["DynamoDB Accelerator (DAX)", "ElastiCache for Memcached with custom caching code", "A read replica", "DynamoDB Streams"],
 0, "DAX is an in-memory cache for DynamoDB that is API-compatible, giving microsecond read latency with minimal code changes."],

["A web application repeatedly runs the same expensive SQL queries on an RDS database. The company wants to reduce database load and latency. What should be used?",
 ["Amazon ElastiCache (Redis OSS, Valkey, or Memcached) with a cache-aside strategy", "More RDS storage", "RDS Multi-AZ", "Amazon S3 Glacier"],
 0, "Caching query results in ElastiCache reduces repeated database queries and improves response times."],

["Which ElastiCache engine features make Redis OSS/Valkey a better choice than Memcached for some workloads? (Choose TWO.)",
 ["Data persistence and replication with automatic failover", "Advanced data structures such as sorted sets for leaderboards", "Multithreaded simple caching only", "No support for replication", "Only string values"],
 [0, 1], "Redis OSS/Valkey supports replication, Multi-AZ failover, persistence, pub/sub, and rich data types. Memcached is simple, multithreaded, and has no replication or persistence."],

["A gaming company needs a real-time leaderboard that ranks millions of players by score with very low latency. Which solution fits BEST?",
 ["Amazon ElastiCache for Redis OSS/Valkey sorted sets", "Amazon RDS with ORDER BY queries", "Amazon S3 with Athena", "Amazon Redshift"],
 0, "Redis sorted sets keep members ordered by score and support fast rank queries, making them ideal for leaderboards."],

["Serverless Lambda functions open many connections to an RDS database during traffic spikes, causing 'too many connections' errors. What should be used?",
 ["Amazon RDS Proxy", "A larger Lambda memory size", "RDS read replicas only", "DynamoDB Streams"],
 0, "RDS Proxy pools and shares database connections, improving scalability and resilience for applications such as Lambda that open many connections."],

["A company needs a petabyte-scale data warehouse for complex analytical SQL queries on structured data. Which service should be used?",
 ["Amazon Redshift", "Amazon RDS for PostgreSQL", "Amazon DynamoDB", "Amazon ElastiCache"],
 0, "Redshift is a columnar, massively parallel data warehouse for analytics on large datasets."],

["Analysts want to query data in Amazon S3 from Amazon Redshift without loading it into the cluster. Which feature should be used?",
 ["Amazon Redshift Spectrum (external tables)", "Redshift concurrency scaling", "Redshift snapshots", "DynamoDB Streams"],
 0, "Redshift Spectrum queries data directly in S3 using external tables, alongside data stored in Redshift."],

["A Redshift cluster becomes slow when many users run queries at the same time during business hours. Which feature adds capacity automatically for concurrent queries?",
 ["Concurrency scaling", "Elastic resize to a smaller cluster", "Cross-Region snapshots", "Enhanced VPC routing"],
 0, "Concurrency scaling automatically adds transient cluster capacity to handle bursts of concurrent queries."],

["A company needs a database for a social network that stores relationships between users and runs queries such as 'friends of friends' quickly. Which service should be used?",
 ["Amazon Neptune", "Amazon DynamoDB", "Amazon Redshift", "Amazon RDS for MySQL"],
 0, "Neptune is a managed graph database optimized for highly connected data and graph queries (Gremlin, openCypher, SPARQL)."],

["An IoT application stores trillions of time-stamped sensor readings and needs fast time-based queries and automatic tiering of older data. Which service fits BEST?",
 ["Amazon Timestream", "Amazon RDS for Oracle", "Amazon Neptune", "Amazon DocumentDB"],
 0, "Timestream is a serverless time series database that stores recent data in memory and older data in cost-optimized storage, with built-in time series functions."],

["A company is migrating a MongoDB application and wants a managed, compatible document database. Which service should be used?",
 ["Amazon DocumentDB (with MongoDB compatibility)", "Amazon Keyspaces", "Amazon Neptune", "Amazon Redshift"],
 0, "DocumentDB is a managed JSON document database compatible with MongoDB APIs and drivers."],

["A company runs Apache Cassandra workloads and wants a serverless, managed, Cassandra-compatible database. Which service fits?",
 ["Amazon Keyspaces (for Apache Cassandra)", "Amazon DocumentDB", "Amazon Aurora", "Amazon ElastiCache"],
 0, "Amazon Keyspaces is a serverless, managed database compatible with Cassandra Query Language (CQL)."],

["A company needs a ledger database with an immutable, cryptographically verifiable transaction history. Which approach is recommended now that Amazon QLDB is discontinued?",
 ["Use Amazon Aurora PostgreSQL with an audit or history table design (the AWS-recommended migration path)", "Use Amazon S3 Glacier", "Use Amazon ElastiCache", "Use Amazon Neptune"],
 0, "Amazon QLDB reached end of support in July 2025. AWS recommends migrating ledger workloads to Aurora PostgreSQL with patterns that keep verifiable history."],

["A DynamoDB table uses a partition key with only a few distinct values, and requests are throttled even though total capacity is not used. What is the problem?",
 ["Hot partitions caused by low-cardinality partition keys", "The table is encrypted", "The sort key is too long", "Global tables are disabled"],
 0, "DynamoDB distributes data by partition key. Low-cardinality keys concentrate traffic on a few partitions, causing throttling. High-cardinality keys (or write sharding) fix this."],

["An application needs to query a DynamoDB table by an attribute that is not the table's partition key. Which feature should be used?",
 ["A global secondary index (GSI) with that attribute as its key", "A local secondary index created after the table exists", "A scan with a filter every time", "DynamoDB Streams"],
 0, "GSIs allow queries on alternative partition and sort keys and can be added at any time. LSIs must be created with the table and share its partition key."],

["Which statements about DynamoDB capacity modes are correct? (Choose TWO.)",
 ["On-demand mode charges per request and handles unpredictable traffic without capacity planning", "Provisioned mode with auto scaling is cost-effective for predictable traffic", "On-demand mode requires setting read and write capacity units", "Provisioned mode cannot be changed after creation", "On-demand mode has a maximum of 100 requests per second"],
 [0, 1], "On-demand suits unpredictable workloads, and provisioned with auto scaling suits steady, predictable traffic. You can switch modes."],

["An application reads DynamoDB items immediately after writing them and must always see the latest data. What should be used?",
 ["Strongly consistent reads", "Eventually consistent reads", "DAX for all reads", "Global tables in another Region"],
 0, "Strongly consistent reads return the most recent data. Eventually consistent reads (the default) may return stale data briefly and cost half as much. DAX serves eventually consistent reads."],

["A company needs to react to every change in a DynamoDB table, such as sending notifications when new items are added. Which feature should be used?",
 ["DynamoDB Streams with a Lambda trigger", "DynamoDB Accelerator", "A global secondary index", "Point-in-time recovery"],
 0, "DynamoDB Streams captures item-level changes in order, and Lambda can process them in near real time."],

["An Aurora cluster has heavy read traffic and the company wants read capacity to scale automatically with load. What should be used?",
 ["Aurora Auto Scaling for Aurora Replicas", "Multi-AZ standby instances", "A larger writer instance only", "Aurora Backtrack"],
 0, "Aurora Auto Scaling adds or removes Aurora Replicas based on metrics such as CPU or connections. Applications read through the reader endpoint."],

["A company runs an application with unpredictable, intermittent database usage and wants a relational database that scales capacity automatically in fine-grained increments. Which option fits?",
 ["Amazon Aurora Serverless v2", "RDS for MySQL with a fixed instance size", "Amazon Redshift provisioned", "Amazon DynamoDB provisioned mode"],
 0, "Aurora Serverless v2 scales capacity instantly in fine-grained ACU increments based on load, and can scale down (even to zero) when idle."],

["A database administrator wants to find which SQL queries cause the most load on an RDS database. Which feature should be used?",
 ["Amazon RDS Performance Insights (CloudWatch Database Insights)", "RDS Multi-AZ", "AWS Trusted Advisor", "Amazon Inspector"],
 0, "Performance Insights shows database load and the top SQL statements, waits, and hosts contributing to it."],

["Which caching strategy loads data into the cache only when it is requested and missing (a cache miss)?",
 ["Lazy loading (cache-aside)", "Write-through", "Write-behind", "Read replica"],
 0, "With lazy loading, the application checks the cache first and on a miss reads from the database and populates the cache."],

["A company wants cached data to always be up to date with the database after each write. Which caching strategy should be used, and what is its downside?",
 ["Write-through; it adds write latency and may cache data that is never read", "Lazy loading; data is never stale", "No caching; it is always faster", "TTL of zero; it reduces cost"],
 0, "Write-through updates the cache whenever the database is written, keeping it current, at the cost of write overhead and possibly caching unused data. TTLs help manage unused entries."],

["Which TWO practices help keep a cache effective and prevent stale data? (Choose TWO.)",
 ["Set a time to live (TTL) on cached items", "Invalidate or update cached entries when the underlying data changes", "Never expire any cache entries", "Cache only data that changes every millisecond", "Store the cache on the database server's disk"],
 [0, 1], "TTLs limit how long data can be stale, and invalidation or write-through keeps the cache in sync with updates."],

["A company needs a relational database with read latency under 10 ms for users in Europe and North America, with writes in one Region. Which solution fits?",
 ["Aurora Global Database with a secondary Region serving local reads", "RDS Multi-AZ in one Region", "DynamoDB with eventual consistency in one Region", "Redshift Spectrum"],
 0, "Aurora Global Database replicates to secondary Regions for low-latency local reads, with writes in the primary Region (or write forwarding)."],

["A company stores user session data that must be accessed in under a millisecond and survive the loss of a cache node. Which configuration fits?",
 ["ElastiCache for Redis OSS/Valkey with replication and Multi-AZ", "ElastiCache for Memcached with one node", "RDS for MySQL", "S3 Standard"],
 0, "Redis OSS/Valkey with replicas and Multi-AZ gives sub-millisecond performance and high availability for session data."],

["A company wants a serverless cache with no capacity planning that scales automatically for a variable workload. Which option fits?",
 ["Amazon ElastiCache Serverless", "A fixed-size Memcached cluster", "DynamoDB provisioned", "RDS read replicas"],
 0, "ElastiCache Serverless scales cache capacity automatically based on traffic, without managing nodes."],

["A company wants a durable, Redis OSS-compatible primary database with microsecond reads and single-digit millisecond writes, using a Multi-AZ transaction log. Which service fits?",
 ["Amazon MemoryDB", "Amazon ElastiCache for Memcached", "Amazon DynamoDB Accelerator", "Amazon Timestream"],
 0, "MemoryDB is a durable, in-memory database compatible with Redis OSS/Valkey, storing data in a Multi-AZ transaction log so it can be used as a primary database."],

["A company runs a read-heavy web application on RDS for PostgreSQL across several Regions. It wants reads served locally in each Region. What should be done?",
 ["Create cross-Region read replicas in each Region", "Use Multi-AZ in each Region", "Use RDS Proxy in one Region", "Use Redshift"],
 0, "Cross-Region read replicas give local read access in other Regions with asynchronous replication."],

["An e-commerce application uses DynamoDB and needs to query orders by customer and date range efficiently. How should the table be designed?",
 ["Use the customer ID as the partition key and the order date as the sort key", "Use the order date as the partition key with no sort key", "Use a random UUID as the only key and scan with filters", "Store all orders in one item"],
 0, "A partition key of customer ID and a sort key of date lets the application query a customer's orders by date range efficiently."],

["Which DynamoDB feature automatically deletes items after a specified timestamp at no extra cost, such as expired sessions?",
 ["Time to Live (TTL)", "Point-in-time recovery", "DynamoDB Streams", "Global tables"],
 0, "DynamoDB TTL deletes expired items automatically without consuming write capacity."],

["A company needs to export DynamoDB data to S3 for analytics without affecting table performance. What should be used?",
 ["DynamoDB export to S3 (from PITR backups)", "A full table scan from an EC2 instance during peak time", "DynamoDB Streams to S3 directly", "DAX"],
 0, "DynamoDB export to S3 uses PITR data and does not consume read capacity, so it doesn't affect the table's performance. Zero-ETL integrations are also available."],

["A company wants to run analytics on operational data from Aurora MySQL in Amazon Redshift in near real time without building ETL pipelines. Which feature should be used?",
 ["Aurora zero-ETL integration with Amazon Redshift", "AWS Glue crawlers every hour", "DMS full load once a day", "S3 Cross-Region Replication"],
 0, "Zero-ETL integrations replicate data from Aurora (and other sources) to Redshift in near real time without custom pipelines."],

["Which RDS feature lets a database automatically grow its storage when it is running out of free space?",
 ["RDS storage autoscaling", "Multi-AZ", "Read replicas", "Performance Insights"],
 0, "RDS storage autoscaling increases allocated storage automatically when free space is low, up to a maximum you set."],

["A company's RDS database is limited by write throughput on a General Purpose SSD volume. Which change can improve write performance? (Choose TWO.)",
 ["Change storage to Provisioned IOPS SSD (io2) or increase gp3 IOPS", "Scale up to a larger instance class with more EBS bandwidth", "Add read replicas", "Enable Multi-AZ", "Use a smaller instance class"],
 [0, 1], "Write performance depends on storage IOPS and instance bandwidth. Read replicas don't help writes, and Multi-AZ can add slight write latency."],

["A company stores product catalog data that needs flexible schemas and fast lookups by product ID, with millions of reads per second during sales. Which database fits BEST?",
 ["Amazon DynamoDB with on-demand capacity (and DAX if needed)", "Amazon Redshift", "Amazon RDS for SQL Server on a small instance", "Amazon S3 Glacier"],
 0, "DynamoDB handles flexible schemas and massive request rates with consistent low latency."],

["Which TWO database services are fully serverless with automatic scaling and no instances to choose? (Choose TWO.)",
 ["Amazon DynamoDB", "Amazon Aurora Serverless v2 (capacity-based)", "Amazon RDS for Oracle provisioned", "Amazon Redshift provisioned clusters", "Self-managed MySQL on EC2"],
 [0, 1], "DynamoDB and Aurora Serverless v2 scale capacity automatically. (Redshift Serverless, Keyspaces, and Timestream are other serverless options.)"],

["An application must search product descriptions with full-text search, fuzzy matching, and relevance ranking. Which service should be used?",
 ["Amazon OpenSearch Service", "Amazon RDS for MySQL LIKE queries", "Amazon DynamoDB scans", "Amazon Neptune"],
 0, "OpenSearch Service provides full-text search, relevance scoring, and analytics."],

["A company wants Aurora replicas to serve reads but the application uses one connection string. How can it distribute read connections across replicas?",
 ["Use the Aurora reader endpoint, which load-balances connections across replicas", "Connect to each replica's IP address", "Use the cluster endpoint for reads", "Use Route 53 geolocation"],
 0, "The reader endpoint distributes connections across available Aurora Replicas."],

["A company runs a heavy analytics workload on the same Aurora cluster as its OLTP application. How can it isolate analytics without affecting OLTP?",
 ["Create Aurora replicas for analytics and use a custom endpoint that points only to them (or use a clone)", "Run analytics on the writer instance", "Use the cluster endpoint", "Disable Aurora replicas"],
 0, "Custom endpoints group specific replicas (for example, larger instances for analytics), isolating workloads. Aurora clones are another option for ad hoc analysis."],

["Which statement about read replica replication lag in RDS is correct?",
 ["Replicas use asynchronous replication, so reads from replicas may return slightly stale data", "Replicas are always perfectly in sync", "Replicas use synchronous replication", "Replicas can accept writes by default"],
 0, "RDS read replicas replicate asynchronously, so applications must tolerate eventual consistency when reading from them."],

["A company needs to cache responses from a slow REST API used by thousands of clients, for 5 minutes. The API is built with API Gateway REST APIs. What is the simplest option?",
 ["Enable API Gateway caching on the stage with a 300-second TTL", "Add ElastiCache and rewrite the backend", "Use DynamoDB Streams", "Increase Lambda memory"],
 0, "API Gateway REST API caching stores responses for a TTL, reducing calls to the backend."],

["Which ElastiCache option is the BEST fit for a simple, multithreaded cache of database query results with horizontal scaling and no need for persistence?",
 ["ElastiCache for Memcached", "ElastiCache for Redis OSS with AOF persistence", "MemoryDB", "DynamoDB Accelerator"],
 0, "Memcached is simple, multithreaded, and easy to scale out, with no replication or persistence."],

["A company runs a relational database requiring more than 15 read replicas and very large read scale for a global user base. Which approach is suitable?",
 ["Aurora with up to 15 replicas per Region and Aurora Global Database for additional Regions", "RDS for MySQL with 100 replicas in one Region", "DynamoDB global tables only", "Single-AZ RDS"],
 0, "Aurora supports up to 15 replicas per cluster, and Global Database adds secondary Regions with their own replicas for additional read scale."],

["Which TWO steps improve Amazon Redshift query performance? (Choose TWO.)",
 ["Choose appropriate distribution and sort keys (or use automatic table optimization)", "Use materialized views for frequent aggregations", "Store data in row-based CSV inside Redshift", "Disable compression", "Run all queries on a single slice"],
 [0, 1], "Distribution and sort keys reduce data movement and scanning, and materialized views precompute results."],

["A company wants a data warehouse without managing clusters, paying only when queries run. Which option fits?",
 ["Amazon Redshift Serverless", "Amazon Redshift provisioned RA3 cluster", "Amazon RDS for PostgreSQL", "Amazon EMR on EC2"],
 0, "Redshift Serverless automatically provisions and scales warehouse capacity and charges for capacity used."],

["A DynamoDB table needs very high write throughput, but all writes go to the same partition key (today's date). How can writes be distributed?",
 ["Add a random or calculated suffix to the partition key (write sharding)", "Use strongly consistent reads", "Add an LSI", "Reduce the item size to 1 byte"],
 0, "Write sharding spreads writes for a hot key across multiple partitions by adding a suffix, then queries combine results."],

["An application uses an RDS for MySQL database for a read-heavy mobile game. Most reads are for player profiles that rarely change. Which combination provides the best performance at lowest cost?",
 ["Cache player profiles in ElastiCache and use read replicas for remaining reads", "Scale up to the largest instance", "Use Multi-AZ only", "Use Redshift"],
 0, "Caching rarely changing data in memory removes most database reads, and replicas absorb the rest."],

["A company needs to run complex SQL joins and transactions with strong consistency for an order management system. Which database type fits BEST?",
 ["A relational database such as Amazon Aurora or Amazon RDS", "Amazon DynamoDB without transactions", "Amazon S3", "Amazon Timestream"],
 0, "Relational databases are designed for complex joins, ACID transactions, and strong consistency."]
]);
