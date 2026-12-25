variable "aws_region" {
  description = "AWS region in which to deploy the application."
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Name used to identify application resources."
  type        = string
  default     = "clarity-health"
}

variable "environment" {
  description = "Deployment environment name."
  type        = string
  default     = "demo"
}

variable "container_image_tag" {
  description = "Tag of the already-published application image in ECR."
  type        = string
  default     = "latest"
}

variable "desired_count" {
  description = "Number of ECS tasks to run."
  type        = number
  default     = 1
}
