+++
# A new project. Fill in the fields below and write what the project is under the second +++.
# It stays a draft until you change draft = true to draft = false.
title = '{{ replace .File.ContentBaseName "-" " " | humanize }}'
# The start date of the project. Projects are listed newest first.
date = {{ .Date }}
draft = true
# One line. It shows on the card and on the page.
description = ''
# Optional headline of the page. Empty: the title.
titular = ''
# next (shown as In progress), done or planned.
estado = 'next'
chips = []
# Optional. Why the project exists, in one or two sentences. It shows on the project card under the description.
porque = ''
# Link to the public code. Empty: not shown.
repo = ''
# Optional. While repo is empty, a short note on the card about when the code opens. Empty: nothing shows.
codigo_pronto = ''
# Optional. One line under the title of the stages on the project page. Empty: nothing shows.
nota_etapas = ''

# Optional. What is made up and what is real, side by side on the project page.
# [real]
#   inventado = ''
#   real = ''

# Optional. How I run each stage, as numbered steps. icono is an id from the sprite without "i-".
# [[metodo]]
#   icono = 'pen'
#   titulo = ''
#   texto = ''

# Optional. What each stage leaves behind. carpeta is the folder in the repository; it links only when repo is set.
# [[deja]]
#   icono = 'pen'
#   titulo = ''
#   texto = ''
#   carpeta = ''

# Optional stages, numbered from 01 in this order. Each one has the same states.
# [[etapas]]
#   titulo = ''
#   texto = ''
#   estado = 'planned'
#   chips = []
#   cierre = 2027-01-15   # optional, the date a done stage closed
#   # Optional, repeatable. A working document of the stage in the repository. It links to GitHub only when repo is set.
#   [[etapas.documentos]]
#     titulo = ''
#     ruta = ''
+++

What the project is and why I build it, in two or three sentences.
