provider "aws" {
  region = var.aws_region

  default_tags {
    tags = {
      Project     = "3-tier-devops-project"
      Environment = "dev"
      ManagedBy   = "Terraform"
    }
  }
}
