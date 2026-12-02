// Fills the live counts on the repository cards (see
// _includes/repository_list.liquid):
//   - GitHub repositories: stars and forks
//   - Hugging Face datasets: all-time downloads and likes
//   - Hugging Face spaces: likes
// One unauthenticated API request per card. The numbers written into the page at
// build time stay visible until the live value arrives; a failed request simply
// keeps them (or keeps the slot hidden when there is no stored number).
(function () {
  function format(n) {
    return n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, "") + "k" : String(n);
  }

  function fill(card, selector, attribute, data) {
    card.querySelectorAll(selector).forEach(function (slot) {
      var value = data[slot.getAttribute(attribute)];
      if (typeof value !== "number") return;
      slot.querySelector(".repo-card__count").textContent = format(value);
      slot.hidden = false;
    });
  }

  function load(url, options, done) {
    fetch(url, options)
      .then(function (response) {
        if (!response.ok) throw new Error(response.status);
        return response.json();
      })
      .then(done)
      .catch(function () {});
  }

  document.querySelectorAll(".repo-card[data-repo]").forEach(function (card) {
    load("https://api.github.com/repos/" + card.dataset.repo, { headers: { Accept: "application/vnd.github+json" } }, function (data) {
      fill(card, "[data-repo-stat]", "data-repo-stat", data);
    });
  });

  document.querySelectorAll(".repo-card[data-hf]").forEach(function (card) {
    // Spaces have no download count, and the API rejects that field for them.
    var fields = card.dataset.hf.indexOf("datasets/") === 0 ? "?expand[]=downloadsAllTime&expand[]=likes" : "?expand[]=likes";
    var url = "https://huggingface.co/api/" + card.dataset.hf + fields;
    load(url, {}, function (data) {
      fill(card, "[data-hf-stat]", "data-hf-stat", data);
    });
  });
})();
