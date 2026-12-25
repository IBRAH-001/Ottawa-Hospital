variable "name" {
  description = "Name used to identify application resources."
  type        = string
}

variable "image" {
  description = "Full container image URI, including repository and tag."
  type        = string
}

variable "vpc_id" {
  description = "VPC ID for the application."
  type        = string
}

variable "public_subnet_ids" {
  description = "Public subnet IDs for the load balancer and Fargate tasks."
  type        = list(string)
}

variable "container_port" {
  description = "Port exposed by the application container."
  type        = number
  default     = 8080
}

variable "desired_count" {
  description = "Number of ECS tasks to run."
  type        = number
  default     = 1
}

variable "task_cpu" {
  description = "Fargate task CPU units."
  type        = number
  default     = 256
}

variable "task_memory" {
  description = "Fargate task memory in MiB."
  type        = number
  default     = 512
}

variable "aws_region" {
  description = "AWS region used for CloudWatch Logs."
  type        = string
  default     = "us-east-1"
}
