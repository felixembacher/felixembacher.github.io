---
layout: project
title: Retrieval Data Loop
description: "Closing the loop between retrieval and training: a failure of the driving model becomes a text query, matching scenes are retrieved from fleet data, and the model is patched in a targeted way."
category: Project
importance: 3
img: assets/img/project_images/retrieval-data-loop/thumbnail.webp
year: 2026
org: Mercedes-Benz AG
stack: [Qwen3-VL, Qwen3-VL-Embedding, Closed-loop simulation]
giscus_comments: false
---

End-to-end driving models fail on rare, long-tail situations. Collecting more data of everything is
expensive, and most of it would not help. The retrieval data loop instead starts from the failure
itself and fixes it in a targeted way. It was developed in the master's thesis of K. Fedurko at
Mercedes-Benz.

{% include figure.liquid loading="eager" path="/assets/img/project_images/retrieval-data-loop/slide.webp" class="img-fluid rounded z-depth-1" caption="The retrieval data loop for long-tail scenarios in end-to-end autonomous driving." zoomable=true %}

## How the loop works

1. **Failure case.** The driving model fails in a situation, for example a fire truck that obstructs
   the road ahead.
2. **Query.** A vision-language model (Qwen3-VL) describes the failure as a text query.
3. **Retrieval.** An embedding model (Qwen3-VL-Embedding) encodes the query and retrieves similar
   scenarios from a large-scale fleet dataset that was pre-embedded offline.
4. **Patching.** With a couple of new scenarios, the model is fine-tuned. With many new scenarios,
   a new model is released. Either way, the failure case turns into a success case.

## Results

The loop is evaluated in closed loop in simulation. Only the planner attention, the feed-forward
layers and the BEV projection are fine-tuned on the retrieved scenes. In the target scenario, a blocked
road, the baseline never succeeds. After patching, the success rate rises to 80%, while the general
Bench2Drive score stays at the same level.

<div class="table-responsive">
  <table class="table table-sm">
    <thead>
      <tr>
        <th></th>
        <th>B2D DS</th>
        <th>B2D SR [%]</th>
        <th>Road blocked DS</th>
        <th>Road blocked SR [%]</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Baseline</td><td>88.73</td><td>74</td><td>62.8</td><td>0</td></tr>
      <tr><td>Targeted patching</td><td>88.52</td><td>72</td><td>83.0</td><td>80</td></tr>
    </tbody>
  </table>
</div>

_B2D: Bench2Drive, DS: driving score, SR: success rate._

<div class="d-flex flex-wrap justify-content-center" style="gap: 1.5rem">
  <figure style="width: 320px; max-width: 100%; margin: 0">
    <img src="{{ '/assets/img/project_images/retrieval-data-loop/hay.gif' | relative_url }}" class="img-fluid rounded z-depth-1" alt="Baseline closed-loop recording of our end-to-end model on a road blocked by hay bales" width="320" height="180">
    <figcaption class="caption">Baseline closed-loop recording of our end-to-end model on a road blocked by hay bales.</figcaption>
  </figure>
  <figure style="width: 320px; max-width: 100%; margin: 0">
    <img src="{{ '/assets/img/project_images/retrieval-data-loop/blocked.gif' | relative_url }}" class="img-fluid rounded z-depth-1" alt="After targeted patching, our end-to-end model generalizes to fully blocked roads" width="320" height="180">
    <figcaption class="caption">After targeted patching, our end-to-end model generalizes to fully blocked roads.</figcaption>
  </figure>
</div>

The retrieval step builds on the [Scene Mining Search Tool]({{ '/projects/rare-object-scene-retrieval/' | relative_url }}).
