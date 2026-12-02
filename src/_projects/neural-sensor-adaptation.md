---
layout: project
title: Neural Rendering for Sensor Adaptation
description: "Reusing labeled data across vehicle types: neural rendering converts camera data recorded on one carline into the sensor setup of another, so 3D object detectors transfer without new recordings."
category: Project
importance: 2
img: assets/img/project_images/neural-sensor-adaptation/thumbnail.webp
year: 2025
org: Mercedes-Benz AG
role: Method, experiments
stack: [PyTorch, Neural Rendering, StreamPETR]
links:
  - name: CamShift project page
    url: https://dmholtz.github.io/camshift/
  - name: Paper (arXiv)
    url: https://arxiv.org/abs/2508.12695
  - name: Paper (IEEE IV 2025)
    url: https://ieeexplore.ieee.org/document/11097434
  - name: Code
    url: https://github.com/iis-esslingen/camshift
related_publications: true
giscus_comments: false
---

Every vehicle type — sedan, compact, SUV, van — mounts its cameras at different heights and angles.
A camera-based 3D object detector trained on one carline degrades sharply on another: StreamPETR
trained on an SUV dataset reaches only 17.3% mAP when tested on a subcompact vehicle. Recording and
labeling a new dataset for every carline does not scale.

To measure this cross-sensor domain gap, we built CamShift, a nuScenes-inspired dataset in CARLA that
simulates the camera setups of a subcompact vehicle and an SUV.

## Neural sensor adaptation

Instead, a neural scene representation is trained on the original recordings and then rendered
from the camera poses of the new carline {% cite Embacher_2025_IV %}. The existing labels carry
over, so the whole dataset is converted to the new sensor setup without new recordings, with
quality control on the rendered views.

{% include figure.liquid loading="eager" path="/assets/img/project_images/neural-sensor-adaptation/graphical-abstract.webp" class="img-fluid rounded z-depth-1" caption="Neural sensor adaptation: a neural scene representation trained on the original carline renders novel views for the new carline." zoomable=true %}

Trained on the converted dataset, the same detector reaches 44.8% mAP on the target vehicle, up from
17.3%.

{% include figure.liquid path="/assets/img/project_images/neural-sensor-adaptation/qualitative-1.webp" class="img-fluid rounded z-depth-1" zoomable=true %}

{% include figure.liquid path="/assets/img/project_images/neural-sensor-adaptation/qualitative-2.webp" class="img-fluid rounded z-depth-1" caption="StreamPETR deployed on the subcompact vehicle. Red: trained on the original SUV data. Green: trained on the neurally adapted data." zoomable=true %}
