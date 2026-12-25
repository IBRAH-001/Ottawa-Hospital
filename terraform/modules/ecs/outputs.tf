output "load_balancer_dns_name" {
  description = "DNS name of the public application load balancer."
  value       = aws_lb.app.dns_name
}

output "cluster_name" {
  description = "Name of the ECS cluster."
  value       = aws_ecs_cluster.app.name
}
