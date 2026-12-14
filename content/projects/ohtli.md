+++
# The Ohtli project. Its card on the home page and on /projects/, and its own page.
# Here you change the status, the stages, the method, the documents and what each stage leaves behind.
title = 'Ohtli'
titular = 'One service, built in *seven stages.*'
# The start date of the project.
date = 2026-11-26
description = 'A ticket-selling service I am building on AWS, to run as if it were production.'
# next (shown as In progress), done or planned.
estado = 'next'
chips = ['aws', 'terraform', 'docker', 'linux']
# Optional. Why the project exists, in one or two sentences. It shows on the project card under the description.
porque = 'Ohtli is my lab. A made-up company sells event tickets with pretix, and I do the work of its infrastructure engineer. Each stage ends with an article about what I decided and what broke.'
# Link to the public code. Empty: not shown.
repo = ''
# Optional. While repo is empty, a short note on the card about when the code opens. Empty: nothing shows.
codigo_pronto = 'Public repo opens at stage 2'
# Optional. One line under the title of the stages on the project page. Empty: nothing shows.
nota_etapas = 'Each stage builds on the one before. I plan its details when it starts.'

# Optional. What is made up and what is real, side by side on the project page. Either side can be empty.
[real]
  inventado = 'The ticket company is made up. It has no customers and no real users.'
  real = 'The AWS account is real and so is the bill. The app, pretix, is real and its code is public. The failures and the articles are real too.'

# Optional. How I run each stage, as numbered steps on the project page. icono is an id from the sprite without "i-".
[[metodo]]
  icono = 'pen'
  titulo = 'Goal'
  texto = 'Each stage starts with a goal and how I will know it is done. Not the steps.'
[[metodo]]
  icono = 'box'
  titulo = 'Build'
  texto = 'I build it on AWS. In the first stages I can follow the official guides. Later the help drops, until I only get a requirement and plan the work myself.'
[[metodo]]
  icono = 'pulse'
  titulo = 'Break and review'
  texto = 'When a stage is done, an AI injects failures from real incidents and gives me only the symptom a customer would report. From stage two on, I also review and reject AI-generated pull requests carrying real production bugs. The AI never builds the lab or gives me steps.'
[[metodo]]
  icono = 'branch'
  titulo = 'Write'
  texto = 'I write down what I decided and what broke.'

# Optional. What each stage leaves behind, as small cards. carpeta is the folder in the repository. It links only when repo is set.
[[deja]]
  icono = 'branch'
  titulo = 'Decisions'
  texto = 'The choices I made in the stage and why.'
  carpeta = ''
[[deja]]
  icono = 'pulse'
  titulo = 'Failures'
  texto = 'What I saw, what it was and how long it took me to bring the service back.'
  carpeta = ''
[[deja]]
  icono = 'search'
  titulo = 'Numbers'
  texto = 'Monthly cost, recovery times and what I measured.'
  carpeta = ''

# Stages, numbered from 01 in this order. estado is next, done or planned.
# Optional per stage: cierre, the date a done stage closed (for example cierre = 2027-01-15).
# Articles show under a stage when they have project = 'ohtli' and stage set to its number.
# Optional per stage: [[etapas.documentos]], the working documents of the stage in the repository, each with titulo and ruta
# (the path in the repository, spaces allowed). They link to GitHub when repo is set. While it is empty they show as plain text.

[[etapas]]
  titulo = 'By hand'
  texto = 'pretix on one server in my own VPC, installed by hand with HTTPS and tested backups. Everything comes back after a restart.'
  estado = 'next'
  chips = ['linux', 'nginx', 'backups']
[[etapas]]
  titulo = 'Terraform base'
  texto = 'The VPC, server, security groups and IAM built from Terraform code, with remote state and a separate backup bucket.'
  estado = 'planned'
  chips = ['terraform', 'iam', 'bash']
[[etapas]]
  titulo = 'Containers'
  texto = 'My own container image for pretix, stored in ECR and rolled back by tag.'
  estado = 'planned'
  chips = ['docker', 'ecr']
[[etapas]]
  titulo = 'Multi-AZ network and load balancer'
  texto = 'Public and private subnets across two Availability Zones, behind an Application Load Balancer with ACM.'
  estado = 'planned'
  chips = ['networking', 'alb', 'acm']
[[etapas]]
  titulo = 'Managed data'
  texto = 'Data moves off the server: RDS PostgreSQL, managed Redis, shared media and split Terraform states.'
  estado = 'planned'
  chips = ['rds', 'redis', 's3']
[[etapas]]
  titulo = 'ECS Fargate and CI/CD'
  texto = 'Web and worker services on ECS Fargate, deployed from GitHub Actions using OIDC across staging and production.'
  estado = 'planned'
  chips = ['ecs', 'ci/cd', 'oidc']
[[etapas]]
  titulo = 'Reliability, security and rebuild'
  texto = 'An SLO, actionable alerts, autoscaling, a leaked-key drill and a full rebuild from zero against the clock.'
  estado = 'planned'
  chips = ['slo', 'security', 'python']
+++

Ohtli is my lab. A made-up company sells event tickets with pretix, and I do the work of its infrastructure engineer. The service starts simple and grows in seven stages.
