output "vpc_id" {
  description = "ID of the application VPC."
  value       = aws_vpc.app.id
}

output "public_subnet_ids" {
  description = "IDs of the public subnets."
  value       = aws_subnet.public[*].id
}
