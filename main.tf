locals {
  name = "${var.project_name}-${var.environment}"
}

module "container_registry" {
  source = "./terraform/modules/ecr"

  name = local.name
}

module "network" {
  source = "./terraform/modules/network"

  name = local.name
}

module "application" {
  source = "./terraform/modules/ecs"

  name              = local.name
  image             = "${module.container_registry.repository_url}:${var.container_image_tag}"
  vpc_id            = module.network.vpc_id
  public_subnet_ids = module.network.public_subnet_ids
  desired_count     = var.desired_count
  aws_region        = var.aws_region
}
