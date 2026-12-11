variable "aws_region" {
  type    = string
  default = "us-east-1"
}

variable "my_ip" {
  description = "Your public IP address in CIDR format"
  type        = string
}

variable "public_key_path" {
  type    = string
  default = "~/.ssh/techiepay-key.pub"
}
