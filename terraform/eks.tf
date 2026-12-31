module "eks" {
  source  = "terraform-aws-modules/eks/aws"
  version = "21.31.0"

  name               = var.cluster_name
  kubernetes_version = var.cluster_version

  endpoint_public_access  = true
  endpoint_private_access = true

  endpoint_public_access_cidrs = [
    var.admin_cidr
  ]

  enable_cluster_creator_admin_permissions = true

  compute_config = {
    enabled = false
  }

  addons = {
    coredns = {}

    kube-proxy = {}

    vpc-cni = {
      before_compute = true
    }

    eks-pod-identity-agent = {
      before_compute = true
    }
  }

  vpc_id     = module.vpc.vpc_id
  subnet_ids = module.vpc.private_subnets

  eks_managed_node_groups = {
    dev_nodes = {
      ami_type = "AL2023_x86_64_STANDARD"

      instance_types = ["t3.medium"]

      min_size     = 2
      max_size     = 3
      desired_size = 2

      disk_size = 30
    }
  }

  tags = {
    Environment = "dev"
    Project     = "3-tier-devops-project"
  }
}
