---
layout: default
title: "Notícias quentes e passo a passo útil no celular"
description: "Passo a passo simples de celular, IA grátis e segurança, por Andre Ricardo. Leia sem cadastro."
canonical_url: https://oficialandrericardo.github.io/
image: /og-home.jpg
---
<p class="saudacao" id="saudacao"></p>
<h1>Notícias quentes e passo a passo útil</h1>
{% for post in site.posts %}<article class="card"><p class="selo">{{ post.categoria }} · {{ post.badge }} · {{ post.minutos }} min</p><h2><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h2><p>{{ post.description }}</p><p class="meta">Andre Ricardo · {{ post.date | date: "%d/%m/%Y" }}</p><a class="ler" href="{{ post.url | relative_url }}">Ler e fazer →</a></article>{% endfor %}
