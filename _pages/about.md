---
permalink: /
title: "Yuchen Xiao"
author_profile: true
redirect_from:
  - /about/
  - /about.html
toc: true
toc_sticky: true
---

{% include toc %}

I am a M.Sc. student in the [LAMDA Group](http://www.lamda.nju.edu.cn/CH.MainPage.ashx) at the [School of Artificial Intelligence, Nanjing University](https://ai.nju.edu.cn/), under the supervision of Assistant Researcher [Lei Yuan](https://www.lamda.nju.edu.cn/yuanl/) and Prof. [Yang Yu](https://www.wolai.com/eyounx/dtR1MTyRXS5tP5Cex4KtdK).

<p>
  <img src="{{ '/images/lamda.jpg' | relative_url }}" alt="LAMDA Group" width="150" style="margin-right: 16px;" />
  <img src="{{ '/images/nju.jpg' | relative_url }}" alt="Nanjing University" width="72" />
</p>

Biography
======

Currently I am a M.Sc. student at the [School of Artificial Intelligence](https://ai.nju.edu.cn/), [Nanjing University](http://www.nju.edu.cn/), and a member of the [LAMDA Group](http://www.lamda.nju.edu.cn/CH.MainPage.ashx). The group is led by Prof. [Zhi-Hua Zhou](http://cs.nju.edu.cn/zhouzh/).

I received my B.Sc. degree in Brain Science and Artificial Intelligence from the [Kuang Yaming Honors School](http://dii.nju.edu.cn/), [Nanjing University](http://www.nju.edu.cn/), in June 2025. In September 2025, I was admitted to pursue the M.Sc. degree at Nanjing University without entrance examination.

Research Interests
======

My research interests include reinforcement learning, especially: 
- Continual & Multi-task reinforcement learning
- Multi-agent reinforcement learning.

Publication
======

{% assign sorted_publications = site.publications | sort: 'date' | reverse %}
{% for category in site.publication_category %}
{% assign category_publications = sorted_publications | where: 'category', category[0] %}
{% if category_publications.size > 0 %}

### {{ category[1].title }}

<ul markdown="0">
{% for post in category_publications %}
  <li>{{ post.authors | strip | markdownify | remove: '<p>' | remove: '</p>' | strip }} {% if post.paperurl %}<a href="{{ post.paperurl | escape }}">{{ post.title | escape }}</a>{% else %}{{ post.title | escape }}{% endif %}. <em>{{ post.venue | escape }}</em>, {{ post.date | date: "%Y" }}.</li>
{% endfor %}
</ul>
{% endif %}
{% endfor %}

Awards and Honors
======

- 基于多智能体强化学习与种群博弈的无人机集群协同技术研究 (“揭榜挂帅擂台赛”全国特等奖，林锟珉、肖雨辰、盛逸飞、李光浩、胡圣和、袁雷、俞扬, 2025)
- People's Scholarship of Nanjing University, 2022 and 2023.

Correspondence
======

Email: [xiaoyuchen@lamda.nju.edu.cn](mailto:xiaoyuchen@lamda.nju.edu.cn)

Laboratory: A202, Siu Yat-Fu Building, Xianlin Campus of Nanjing University

Address: National Key Laboratory for Novel Software Technology, Nanjing University, Xianlin Campus Mailbox 603, 163 Xianlin Avenue, Qixia District, Nanjing 210023, China

中文地址：南京市栖霞区仙林大道 163 号，南京大学仙林校区 603 信箱，软件新技术国家重点实验室，210023

Last updated: April 20, 2026.
