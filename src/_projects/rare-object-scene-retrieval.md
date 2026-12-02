---
layout: project
title: Scene Mining Search Tool
description: "Finding rare, safety-critical objects and driving scenes in large-scale fleet data with vision-language models, and turning them into labeled training data."
category: Project
importance: 1
img: assets/img/project_images/rare-object-scene-retrieval/thumbnail.gif
year: 2026
org: Mercedes-Benz AG
role: Retrieval research, dataset design, search tooling
stack: [PyTorch, Faiss, Vision-Language Models]
links:
  - name: SearchAD project page
    url: https://iis-esslingen.github.io/searchad/
  - name: SearchAD paper (arXiv)
    url: https://arxiv.org/abs/2604.08008
  - name: SearchAD devkit
    url: https://github.com/iis-esslingen/searchad_devkit
  - name: SearchAD dataset (Hugging Face)
    url: https://huggingface.co/datasets/iis-esslingen/SearchAD
  - name: SearchAD benchmark
    url: https://huggingface.co/spaces/SearchADBenchmark/SearchADLargeScaleRareImageRetrievalDatasetforAutonomousDriving
related_publications: true
giscus_comments: false
---

Modern driving models are trained on fleet data recorded across vehicle types and regions. The
common cases are well covered. The cases that matter for safety — an animal on the road, a
tractor, a person on crutches, emergency lights at night — are rare and buried in millions of
frames. This project makes them searchable.

{% assign scene_mining_poster = '/assets/img/project_images/rare-object-scene-retrieval/scene-mining-poster.webp' | relative_url %}
{% include video.liquid path="/assets/video/scene-mining-search-tool.mp4" class="img-fluid rounded z-depth-1" controls=true muted=true loop=true preload="metadata" poster=scene_mining_poster caption="The retrieval framework and the search tool in action: a free-text query such as &quot;traffic cone&quot; returns the best-matching driving scenes." %}

## Language-based retrieval

A vision-language model embeds every image of the fleet data once, offline. At query time, a free
text query such as _"traffic cone"_ or _"snowy road"_ is encoded by the text encoder and the images
are ranked by cosine similarity. An image can serve as the query as well, for few-shot search by
visual similarity. A [Faiss](https://github.com/facebookresearch/faiss) index keeps search
interactive: on 105,830 full-HD images, a query returns in about 1.5 seconds.

The same principle extends from images to scenes: a video encoder embeds whole driving sequences,
so a query such as _"elephant crossing the road"_ retrieves the matching scenario rather than a
single frame.

## SearchAD dataset

Progress in rare-object retrieval was hard to measure, because no dataset targeted it. SearchAD
{% cite Embacher_2026_CVPR %} closes that gap: 423,798 images from public driving datasets, with
513,265 bounding boxes over 90 rare classes.

{% include figure.liquid path="/assets/img/project_images/rare-object-scene-retrieval/searchad-collage.webp" class="img-fluid rounded z-depth-1" caption="Rare objects and scenes annotated in SearchAD." zoomable=true %}

{% include figure.liquid path="/assets/img/project_images/rare-object-scene-retrieval/class-overview.webp" class="img-fluid rounded z-depth-1" caption="Overview of SearchAD classes grouped by category." zoomable=true %}

Queries can be given in language, as example images, or both:

{% include figure.liquid path="/assets/img/project_images/rare-object-scene-retrieval/support-set.webp" class="img-fluid rounded z-depth-1" caption="Language and vision support set for the query &quot;Human – With Sticks or Crutches&quot;." zoomable=true %}

{% include figure.liquid path="/assets/img/project_images/rare-object-scene-retrieval/rarity-comparison.webp" class="img-fluid rounded z-depth-1" caption="Distribution comparison showing the extreme rarity of SearchAD classes." zoomable=true %}

The retrieved scenes can also feed the training of driving models directly, see the
[Retrieval Data Loop]({{ '/projects/retrieval-data-loop/' | relative_url }}) project.
