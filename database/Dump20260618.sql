-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: docflowpro
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Dumping data for table `approvals`
--

LOCK TABLES `approvals` WRITE;
/*!40000 ALTER TABLE `approvals` DISABLE KEYS */;
/*!40000 ALTER TABLE `approvals` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `assignments`
--

LOCK TABLES `assignments` WRITE;
/*!40000 ALTER TABLE `assignments` DISABLE KEYS */;
/*!40000 ALTER TABLE `assignments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `audit_logs`
--

LOCK TABLES `audit_logs` WRITE;
/*!40000 ALTER TABLE `audit_logs` DISABLE KEYS */;
/*!40000 ALTER TABLE `audit_logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `comments`
--

LOCK TABLES `comments` WRITE;
/*!40000 ALTER TABLE `comments` DISABLE KEYS */;
INSERT INTO `comments` VALUES (1,6,2,'Test comment from API','2026-06-09 08:11:26');
/*!40000 ALTER TABLE `comments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `departments`
--

LOCK TABLES `departments` WRITE;
/*!40000 ALTER TABLE `departments` DISABLE KEYS */;
INSERT INTO `departments` VALUES (1,'Electrical'),(2,'Outfit'),(3,'Piping'),(4,'Machinery'),(5,'Hull');
/*!40000 ALTER TABLE `departments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `document_versions`
--

LOCK TABLES `document_versions` WRITE;
/*!40000 ALTER TABLE `document_versions` DISABLE KEYS */;
/*!40000 ALTER TABLE `document_versions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `documents`
--

LOCK TABLES `documents` WRITE;
/*!40000 ALTER TABLE `documents` DISABLE KEYS */;
/*!40000 ALTER TABLE `documents` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `documents_master`
--

LOCK TABLES `documents_master` WRITE;
/*!40000 ALTER TABLE `documents_master` DISABLE KEYS */;
/*!40000 ALTER TABLE `documents_master` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `excel_import_logs`
--

LOCK TABLES `excel_import_logs` WRITE;
/*!40000 ALTER TABLE `excel_import_logs` DISABLE KEYS */;
INSERT INTO `excel_import_logs` VALUES (1,'users.xlsx',7,0,7,'[{\"row\":2,\"email\":\"electrical.admin@docflowpro.com\",\"reason\":\"Missing required fields\"},{\"row\":3,\"email\":\"outfit.admin@docflowpro.com\",\"reason\":\"Missing required fields\"},{\"row\":4,\"email\":\"piping.admin@docflowpro.com\",\"reason\":\"Missing required fields\"},{\"row\":5,\"email\":\"machinery.admin@docflowpro.com\",\"reason\":\"Missing required fields\"},{\"row\":6,\"email\":\"hull.admin@docflowpro.com\",\"reason\":\"Missing required fields\"},{\"row\":7,\"email\":\"user1@docflowpro.com\",\"reason\":\"Missing required fields\"},{\"row\":8,\"email\":\"user2@docflowpro.com\",\"reason\":\"Missing required fields\"}]','2026-06-06 05:51:21'),(2,'users.xlsx',7,0,7,'[{\"row\":2,\"email\":\"electrical.admin@docflowpro.com\",\"reason\":\"Missing required fields\"},{\"row\":3,\"email\":\"outfit.admin@docflowpro.com\",\"reason\":\"Missing required fields\"},{\"row\":4,\"email\":\"piping.admin@docflowpro.com\",\"reason\":\"Missing required fields\"},{\"row\":5,\"email\":\"machinery.admin@docflowpro.com\",\"reason\":\"Missing required fields\"},{\"row\":6,\"email\":\"hull.admin@docflowpro.com\",\"reason\":\"Missing required fields\"},{\"row\":7,\"email\":\"user1@docflowpro.com\",\"reason\":\"Missing required fields\"},{\"row\":8,\"email\":\"user2@docflowpro.com\",\"reason\":\"Missing required fields\"}]','2026-06-06 05:54:51'),(3,'users.xlsx',7,0,7,'[{\"row\":2,\"email\":\"electrical.admin@docflowpro.com\",\"reason\":\"Missing required fields\"},{\"row\":3,\"email\":\"outfit.admin@docflowpro.com\",\"reason\":\"Missing required fields\"},{\"row\":4,\"email\":\"piping.admin@docflowpro.com\",\"reason\":\"Missing required fields\"},{\"row\":5,\"email\":\"machinery.admin@docflowpro.com\",\"reason\":\"Missing required fields\"},{\"row\":6,\"email\":\"hull.admin@docflowpro.com\",\"reason\":\"Missing required fields\"},{\"row\":7,\"email\":\"user1@docflowpro.com\",\"reason\":\"Missing required fields\"},{\"row\":8,\"email\":\"user2@docflowpro.com\",\"reason\":\"Missing required fields\"}]','2026-06-06 05:56:13'),(4,'users.xlsx',7,7,0,'[]','2026-06-06 06:13:36'),(5,'Cabe drum utilization (1) (1).xlsx',24,0,24,'[{\"row\":2,\"reason\":\"Empty row\"},{\"row\":3,\"reason\":\"Empty row\"},{\"row\":4,\"reason\":\"Empty row\"},{\"row\":5,\"reason\":\"Empty row\"},{\"row\":6,\"reason\":\"Empty row\"},{\"row\":7,\"reason\":\"Empty row\"},{\"row\":8,\"reason\":\"Empty row\"},{\"row\":9,\"reason\":\"Empty row\"},{\"row\":10,\"reason\":\"Empty row\"},{\"row\":11,\"reason\":\"Empty row\"},{\"row\":12,\"reason\":\"Empty row\"},{\"row\":13,\"reason\":\"Empty row\"},{\"row\":14,\"reason\":\"Empty row\"},{\"row\":15,\"reason\":\"Empty row\"},{\"row\":16,\"reason\":\"Empty row\"},{\"row\":17,\"reason\":\"Empty row\"},{\"row\":18,\"reason\":\"Empty row\"},{\"row\":19,\"reason\":\"Empty row\"},{\"row\":20,\"reason\":\"Empty row\"},{\"row\":21,\"reason\":\"Empty row\"},{\"row\":22,\"reason\":\"Empty row\"},{\"row\":23,\"reason\":\"Empty row\"},{\"row\":24,\"reason\":\"Empty row\"},{\"row\":25,\"reason\":\"Empty row\"}]','2026-06-15 05:56:14'),(6,'rfp_queries (1).xlsx',3,0,3,'[{\"row\":2,\"reason\":\"Empty row\"},{\"row\":3,\"reason\":\"Empty row\"},{\"row\":4,\"reason\":\"Empty row\"}]','2026-06-15 08:59:10'),(7,'rfp_queries (1).xlsx',3,0,3,'[{\"row\":2,\"reason\":\"Empty row\"},{\"row\":3,\"reason\":\"Empty row\"},{\"row\":4,\"reason\":\"Empty row\"}]','2026-06-15 08:59:55'),(8,'rfp_queries.xlsx',3,0,3,'[{\"row\":2,\"reason\":\"Empty row\"},{\"row\":3,\"reason\":\"Empty row\"},{\"row\":4,\"reason\":\"Empty row\"}]','2026-06-15 09:00:59'),(9,'rfp_queries.xlsx',3,0,3,'[{\"row\":2,\"reason\":\"Empty row\"},{\"row\":3,\"reason\":\"Empty row\"},{\"row\":4,\"reason\":\"Empty row\"}]','2026-06-15 09:01:13'),(10,'rfp_queries (2).xlsx',4,0,4,'[{\"row\":2,\"reason\":\"Empty row\"},{\"row\":3,\"reason\":\"Empty row\"},{\"row\":4,\"reason\":\"Empty row\"},{\"row\":5,\"reason\":\"Empty row\"}]','2026-06-15 09:02:44'),(11,'rfp_queries (3).xlsx',6,0,6,'[{\"row\":2,\"reason\":\"Empty row\"},{\"row\":3,\"reason\":\"Empty row\"},{\"row\":4,\"reason\":\"Empty row\"},{\"row\":5,\"reason\":\"Empty row\"},{\"row\":6,\"reason\":\"Empty row\"},{\"row\":7,\"reason\":\"Empty row\"}]','2026-06-15 09:05:11'),(12,'rfp_queries (3).xlsx',7,0,7,'[{\"row\":2,\"reason\":\"Empty row\"},{\"row\":3,\"reason\":\"Empty row\"},{\"row\":4,\"reason\":\"Empty row\"},{\"row\":5,\"reason\":\"Empty row\"},{\"row\":6,\"reason\":\"Empty row\"},{\"row\":7,\"reason\":\"Empty row\"},{\"row\":8,\"reason\":\"Empty row\"}]','2026-06-15 09:06:59'),(13,'rfp_queries (3).xlsx',7,0,7,'[{\"row\":2,\"reason\":\"Empty row\"},{\"row\":3,\"reason\":\"Empty row\"},{\"row\":4,\"reason\":\"Empty row\"},{\"row\":5,\"reason\":\"Empty row\"},{\"row\":6,\"reason\":\"Empty row\"},{\"row\":7,\"reason\":\"Empty row\"},{\"row\":8,\"reason\":\"Empty row\"}]','2026-06-15 09:07:34'),(14,'rfp_queries (3).xlsx',7,0,7,'[{\"row\":2,\"reason\":\"Empty row\"},{\"row\":3,\"reason\":\"Empty row\"},{\"row\":4,\"reason\":\"Empty row\"},{\"row\":5,\"reason\":\"Empty row\"},{\"row\":6,\"reason\":\"Empty row\"},{\"row\":7,\"reason\":\"Empty row\"},{\"row\":8,\"reason\":\"Empty row\"}]','2026-06-15 09:15:00'),(15,'rfp_queries_sample.xlsx',10,8,2,'[{\"row\":2,\"reason\":\"Duplicate SR No: 1\"},{\"row\":3,\"reason\":\"Duplicate SR No: 2\"}]','2026-06-15 09:36:07'),(16,'rfp_queries_sample.xlsx',10,0,10,'[{\"row\":2,\"reason\":\"Duplicate SR No: 1\"},{\"row\":3,\"reason\":\"Duplicate SR No: 2\"},{\"row\":4,\"reason\":\"Duplicate SR No: 3\"},{\"row\":5,\"reason\":\"Duplicate SR No: 4\"},{\"row\":6,\"reason\":\"Duplicate SR No: 5\"},{\"row\":7,\"reason\":\"Duplicate SR No: 6\"},{\"row\":8,\"reason\":\"Duplicate SR No: 7\"},{\"row\":9,\"reason\":\"Duplicate SR No: 8\"},{\"row\":10,\"reason\":\"Duplicate SR No: 9\"},{\"row\":11,\"reason\":\"Duplicate SR No: 10\"}]','2026-06-15 09:38:38'),(17,'rfp_queries_sample (1).xlsx',10,1,9,'[{\"row\":2,\"reason\":\"Duplicate SR No: 1\"},{\"row\":3,\"reason\":\"Duplicate SR No: 2\"},{\"row\":4,\"reason\":\"Duplicate SR No: 3\"},{\"row\":5,\"reason\":\"Duplicate SR No: 4\"},{\"row\":6,\"reason\":\"Duplicate SR No: 5\"},{\"row\":7,\"reason\":\"Duplicate SR No: 6\"},{\"row\":8,\"reason\":\"Duplicate SR No: 7\"},{\"row\":9,\"reason\":\"Duplicate SR No: 8\"},{\"row\":10,\"reason\":\"Duplicate SR No: 9\"}]','2026-06-15 10:00:11'),(18,'rfp_queries_sample (1).xlsx',10,0,10,'[{\"row\":2,\"reason\":\"Duplicate SR No: 1\"},{\"row\":3,\"reason\":\"Duplicate SR No: 2\"},{\"row\":4,\"reason\":\"Duplicate SR No: 3\"},{\"row\":5,\"reason\":\"Duplicate SR No: 4\"},{\"row\":6,\"reason\":\"Duplicate SR No: 5\"},{\"row\":7,\"reason\":\"Duplicate SR No: 6\"},{\"row\":8,\"reason\":\"Duplicate SR No: 7\"},{\"row\":9,\"reason\":\"Duplicate SR No: 8\"},{\"row\":10,\"reason\":\"Duplicate SR No: 9\"},{\"row\":11,\"reason\":\"Duplicate SR No: 10\"}]','2026-06-15 10:02:08'),(19,'rfp_queries_sample (1).xlsx',10,2,8,'[{\"row\":2,\"reason\":\"Duplicate SR No: 1\"},{\"row\":3,\"reason\":\"Duplicate SR No: 2\"},{\"row\":4,\"reason\":\"Duplicate SR No: 3\"},{\"row\":5,\"reason\":\"Duplicate SR No: 4\"},{\"row\":6,\"reason\":\"Duplicate SR No: 5\"},{\"row\":7,\"reason\":\"Duplicate SR No: 6\"},{\"row\":9,\"reason\":\"Duplicate SR No: 8\"},{\"row\":10,\"reason\":\"Duplicate SR No: 9\"}]','2026-06-15 10:04:51'),(20,'rfp_queries_sample (1).xlsx',10,0,10,'[{\"row\":2,\"reason\":\"Duplicate SR No: 1\"},{\"row\":3,\"reason\":\"Duplicate SR No: 2\"},{\"row\":4,\"reason\":\"Duplicate SR No: 3\"},{\"row\":5,\"reason\":\"Duplicate SR No: 4\"},{\"row\":6,\"reason\":\"Duplicate SR No: 5\"},{\"row\":7,\"reason\":\"Duplicate SR No: 6\"},{\"row\":8,\"reason\":\"Duplicate SR No: 7\"},{\"row\":9,\"reason\":\"Duplicate SR No: 8\"},{\"row\":10,\"reason\":\"Duplicate SR No: 9\"},{\"row\":11,\"reason\":\"Duplicate SR No: 10\"}]','2026-06-15 10:18:37'),(21,'rfp_queries_25rows.xlsx',25,15,10,'[{\"row\":2,\"reason\":\"Duplicate SR No: 1\"},{\"row\":3,\"reason\":\"Duplicate SR No: 2\"},{\"row\":4,\"reason\":\"Duplicate SR No: 3\"},{\"row\":5,\"reason\":\"Duplicate SR No: 4\"},{\"row\":6,\"reason\":\"Duplicate SR No: 5\"},{\"row\":7,\"reason\":\"Duplicate SR No: 6\"},{\"row\":8,\"reason\":\"Duplicate SR No: 7\"},{\"row\":9,\"reason\":\"Duplicate SR No: 8\"},{\"row\":10,\"reason\":\"Duplicate SR No: 9\"},{\"row\":11,\"reason\":\"Duplicate SR No: 10\"}]','2026-06-15 10:24:42');
/*!40000 ALTER TABLE `excel_import_logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `login_audit`
--

LOCK TABLES `login_audit` WRITE;
/*!40000 ALTER TABLE `login_audit` DISABLE KEYS */;
/*!40000 ALTER TABLE `login_audit` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `notifications`
--

LOCK TABLES `notifications` WRITE;
/*!40000 ALTER TABLE `notifications` DISABLE KEYS */;
/*!40000 ALTER TABLE `notifications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `project_assignments`
--

LOCK TABLES `project_assignments` WRITE;
/*!40000 ALTER TABLE `project_assignments` DISABLE KEYS */;
/*!40000 ALTER TABLE `project_assignments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `project_departments`
--

LOCK TABLES `project_departments` WRITE;
/*!40000 ALTER TABLE `project_departments` DISABLE KEYS */;
INSERT INTO `project_departments` VALUES (1,1,1,'2026-06-09 03:49:10'),(2,1,2,'2026-06-09 03:49:20'),(3,1,3,'2026-06-09 03:49:33'),(4,1,4,'2026-06-09 03:49:44'),(5,1,5,'2026-06-09 03:49:54');
/*!40000 ALTER TABLE `project_departments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `projects`
--

LOCK TABLES `projects` WRITE;
/*!40000 ALTER TABLE `projects` DISABLE KEYS */;
/*!40000 ALTER TABLE `projects` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `rfp_queries`
--

LOCK TABLES `rfp_queries` WRITE;
/*!40000 ALTER TABLE `rfp_queries` DISABLE KEYS */;
/*!40000 ALTER TABLE `rfp_queries` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `roles`
--

LOCK TABLES `roles` WRITE;
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` VALUES (3,'department_admin'),(2,'project_admin'),(1,'super_admin'),(4,'user');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `submissions`
--

LOCK TABLES `submissions` WRITE;
/*!40000 ALTER TABLE `submissions` DISABLE KEYS */;
/*!40000 ALTER TABLE `submissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `system_settings`
--

LOCK TABLES `system_settings` WRITE;
/*!40000 ALTER TABLE `system_settings` DISABLE KEYS */;
/*!40000 ALTER TABLE `system_settings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `user_projects`
--

LOCK TABLES `user_projects` WRITE;
/*!40000 ALTER TABLE `user_projects` DISABLE KEYS */;
/*!40000 ALTER TABLE `user_projects` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'SA001','System Super Admin','admin@docflowpro.com','$2a$10$HdGZx5oRbjUmGlTCG5pFie3IChRPjNiAY4zYXCKnbAIIzmJz8ojrm','9999999999',1,1,NULL,'active','2026-06-06 04:06:48',NULL,NULL,0,NULL,0,NULL),(2,'EMP17807264161350','Electrical Admin','electrical.admin@docflowpro.com','$2a$10$xTHpxVqXNFUXJr.f4qSVBuNEUWEAQjTmvAJTRSzWmOtHXdXuGFbNi',NULL,3,1,NULL,'active','2026-06-06 06:13:36',NULL,NULL,0,NULL,0,NULL),(3,'EMP17807264162541','Outfit Admin','outfit.admin@docflowpro.com','$2a$10$IH9C75vhWVyRZgWv1IYgkeWIOvH/kSD6ZBrxK3gY0tocpoP8fhr6W',NULL,3,2,NULL,'active','2026-06-06 06:13:36',NULL,NULL,0,NULL,0,NULL),(4,'EMP17807264163622','Piping Admin','piping.admin@docflowpro.com','$2a$10$/qj9UZ.i5cbFutE5IPCPIe00/3nUhjRq60c306JJJkpAPI99Tvs6K',NULL,3,3,NULL,'active','2026-06-06 06:13:36',NULL,NULL,0,NULL,0,NULL),(5,'EMP17807264164613','Machinery Admin','machinery.admin@docflowpro.com','$2a$10$gqiynNxTyryibowbD6SiLexauyhk/4vo/7c4HK8DyBDs1DKwwfjey',NULL,3,4,NULL,'active','2026-06-06 06:13:36',NULL,NULL,0,NULL,0,NULL),(6,'EMP17807264165594','Hull Admin','hull.admin@docflowpro.com','$2a$10$RkrO2iEaOVJgAuycN3CIduAlpZyVaHOJrLEyFh8qp.8gykt5vo4bO',NULL,3,5,NULL,'active','2026-06-06 06:13:36',NULL,NULL,0,NULL,0,NULL),(7,'EMP17807264166665','User One','user1@docflowpro.com','$2a$10$2HVhKx5MqncwL/gLY39gOe3KzOHBt2Dizx3NUc.oeNkIQ44FaJPKi',NULL,4,1,NULL,'active','2026-06-06 06:13:36',NULL,NULL,0,NULL,0,NULL),(8,'EMP17807264167666','User Two','user2@docflowpro.com','$2a$10$MY1Bc4je5YftTIVL0VYz1OiAJQ0S1rtuiA6WQO3axnhUCr9oN4G1m',NULL,4,1,NULL,'active','2026-06-06 06:13:36',NULL,NULL,0,NULL,0,NULL),(9,'PA001','Project Admin','projectadmin@docflowpro.com','$2a$10$xTHpxVqXNFUXJr.f4qSVBuNEUWEAQjTmvAJTRSzWmOtHXdXuGFbNi',NULL,2,1,NULL,'active','2026-06-12 06:52:13',NULL,NULL,0,NULL,0,NULL),(10,'EMP353616','siva prasad sanapala','sivaprasadsanapala27@gmail.com','$2a$10$.vH.aNhej13YcZ6hxF5qfuGbSII4cni2sm6sdo9cH/bnJPUN8VKHq','8838716546',4,2,NULL,'active','2026-06-15 08:22:17',NULL,NULL,0,NULL,0,NULL),(11,'scs353616','Ram','ramudangersmile1234@gmai.com','$2a$10$SqOfHI9f/gANXNXird9WY.DYO7.fbUiIKjQhqQtquMWeq0fUqkoFW','9848422888',4,3,NULL,'active','2026-06-16 04:19:40',NULL,NULL,0,NULL,0,NULL),(12,'EMP6967','afridbachan','meranambachan@gmail.com','$2a$10$MSuJWuJOMJX80SoVoZ9hm.qj5.T0PfKq1/a62BwQHWLAzd4w30aE6','9121429168',3,3,NULL,'active','2026-06-16 04:21:49',NULL,NULL,0,NULL,0,NULL),(13,'EMP9867','harshi rao','bengalsherni006@gmai,com','$2a$10$X9CdN2zMyujKXl2mK3hHvOTSJA1NBxBeJHOdNe1oBim71P6HUnisS','8420563625',3,5,NULL,'active','2026-06-16 04:26:30',NULL,NULL,0,NULL,0,NULL);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-06-18 10:31:24
