---
layout: default
title: Início
---
<p class="saudacao" id="saudacao"></p>
<h1>Notícias quentes e passo a passo útil</h1>
{% for post in site.posts %}<article class="card"><p class="selo">{{ post.categoria }}</p><h2><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h2><p>{{ post.excerpt | strip_html }}</p><a class="ler" href="{{ post.url | relative_url }}">Ler e fazer →</a></article>{% endfor %}
