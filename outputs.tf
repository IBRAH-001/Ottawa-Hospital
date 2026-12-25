output "application_url" {
  description = "HTTP URL of the deployed application."
  value       = "http://${module.application.load_balancer_dns_name}"
}

output "ecr_repository_url" {
  description = "ECR repository URL for publishing the application image."
  value       = module.container_registry.repository_url
}

output "ecs_cluster_name" {
  description = "ECS cluster hosting the application."
  value       = module.application.cluster_name
}
