output "application_public_ip" {
  value = aws_instance.application.public_ip
}

output "application_private_ip" {
  value = aws_instance.application.private_ip
}

output "monitoring_public_ip" {
  value = aws_instance.monitoring.public_ip
}

output "monitoring_private_ip" {
  value = aws_instance.monitoring.private_ip
}

output "application_url" {
  value = "http://${aws_instance.application.public_ip}"
}

output "ansible_inventory" {
  value = <<-EOT
[application]
app ansible_host=${aws_instance.application.public_ip} private_ip=${aws_instance.application.private_ip}

[monitoring]
monitor ansible_host=${aws_instance.monitoring.public_ip} private_ip=${aws_instance.monitoring.private_ip}

[all:vars]
ansible_user=ubuntu
ansible_ssh_private_key_file=~/.ssh/techiepay-key
ansible_python_interpreter=/usr/bin/python3
EOT
}
