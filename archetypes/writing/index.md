+++
# A new article. Fill in the fields below and write the article under the second +++.
# Put its images in this same folder. It stays a draft until you change draft = true to draft = false.
title = '{{ replace .File.ContentBaseName "-" " " | humanize }}'
date = {{ .Date }}
draft = true
description = ''
# One topic, written as the id in data/topics.toml says.
topics = ['']
# Link to the code or the design note in the Ohtli repository. Empty: not shown.
repo = ''
# The project this article belongs to, as the file name in content/projects says (ohtli for ohtli.md). Empty: none.
project = ''
# Optional. The stage of the project, as its number (1 for stage 01). It lists the article under that stage on the project page. Remove the # to use it.
# stage = 1
+++

## Context

What problem I had, in two or three sentences.

## The options I had

## What I decided and why

## What it cost and what went wrong

## What I would do differently
