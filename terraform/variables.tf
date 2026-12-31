variable "aws_region" {
  type    = string
  default = "ap-south-1"
}

variable "cluster_name" {
  type    = string
  default = "three-tier-devops-eks"
}

variable "cluster_version" {
  type    = string
  default = "1.37"
}

variable "admin_cidr" {
  description = "Trusted public IP allowed to access the EKS API"
  type        = string
}
