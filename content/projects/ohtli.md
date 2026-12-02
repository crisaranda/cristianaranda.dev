+++
# The Ohtli project. Its card on the home page and on /projects/, and its own page.
# Here you change the status, the stages, the method, the documents and what each stage leaves behind.
title = 'Ohtli'
titular = 'One service, built in *nine stages.*'
# The start date of the project.
date = 2026-11-26
description = 'A ticket-selling service I am building on AWS, to run as if it were production.'
# next (shown as In progress), done or planned.
estado = 'next'
chips = ['aws', 'linux', 'pretix']
# Optional. Why the project exists, in one or two sentences. It shows on the project card under the description.
porque = 'Ohtli is my lab. A made-up company sells event tickets with pretix, and I do the work of its infrastructure engineer. Each stage ends with an article about what I decided and what broke.'
# Link to the public code. Empty: not shown.
repo = ''
# Optional. While repo is empty, a short note on the card about when the code opens. Empty: nothing shows.
codigo_pronto = ''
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
  titulo = 'Break'
  texto = 'When I say a stage is done, an AI breaks the lab with failures from real incidents and does not tell me which. I only get the symptom a customer would report. The AI never builds the lab or gives me steps.'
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
  icono = 'pen'
  titulo = 'What I enjoyed'
  texto = 'What I liked most.'
  carpeta = ''

# Stages, numbered from 01 in this order. estado is next, done or planned.
# Optional per stage: cierre, the date a done stage closed (for example cierre = 2027-01-15).
# Articles show under a stage when they have project = 'ohtli' and stage set to its number.
# Optional per stage: [[etapas.documentos]], the working documents of the stage in the repository, each with titulo and ruta
# (the path in the repository, spaces allowed). They link to GitHub when repo is set. While it is empty they show as plain text.

[[etapas]]
  titulo = 'By hand'
  texto = 'pretix on one server, installed by me. Someone can buy a ticket from the internet, and everything comes back after a restart.'
  estado = 'next'
  chips = ['linux', 'server', 'nginx']
[[etapas]]
  titulo = 'Script and Git'
  texto = 'The same server, rebuilt by a script that lives in Git.'
  estado = 'planned'
  chips = ['bash', 'git']
[[etapas]]
  titulo = 'Terraform'
  texto = 'The same server, created by Terraform from code.'
  estado = 'planned'
  chips = ['terraform']
[[etapas]]
  titulo = 'My own network'
  texto = 'Its own network across two Availability Zones, behind a load balancer.'
  estado = 'planned'
  chips = ['networking', 'load balancer']
[[etapas]]
  titulo = 'Managed database'
  texto = 'The data moves to a database that AWS runs, with automatic backups.'
  estado = 'planned'
  chips = ['database', 'backups']
[[etapas]]
  titulo = 'Containers'
  texto = 'The app in a container image of my own.'
  estado = 'planned'
  chips = ['docker']
[[etapas]]
  titulo = 'CI/CD and environments'
  texto = 'Deploys from a pipeline, with a test environment kept apart from production.'
  estado = 'planned'
  chips = ['ci/cd', 'environments']
[[etapas]]
  titulo = 'Reliability'
  texto = 'A reliability target (SLO) for the service, with alerts and autoscaling.'
  estado = 'planned'
  chips = ['slo', 'alerts', 'autoscaling']
[[etapas]]
  titulo = 'Python and rebuild'
  texto = 'Everything destroyed and brought back up, against the clock.'
  estado = 'planned'
  chips = ['python', 'rebuild']
+++

Ohtli is my lab. A made-up company sells event tickets with pretix, and I do the work of its infrastructure engineer. The service starts simple and grows in nine stages.
