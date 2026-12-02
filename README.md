# GitHub.io Website

Personal research homepage of Felix Embacher: <https://felixembacher.github.io>

## Overview

- **Built with:** [Jekyll](https://jekyllrb.com/) and GitHub Pages
- **Design:** based on an [al-folio](https://github.com/alshedivat/al-folio) fork (MIT license, see [LICENSE](LICENSE))

## Layout

- `src/`: the whole site (pages, projects, news, publications, data, layouts, styles and assets)
- `tools/jekyll-docker.sh`: builds and serves the site in a Docker container, no local Ruby needed
- `.github/workflows/deploy.yml`: builds the site and publishes it to the `gh-pages` branch on every push to `main`

## Content

- Homepage text, research focus and fields: `src/_pages/about.md`
- News: `src/_news/`
- Projects: `src/_projects/`
- Publications: `src/_bibliography/papers.bib`
- CV (education, work experience, skills, social work): `src/_data/cv.yml`, page in `src/_pages/cv.md`
- Code, datasets and benchmarks: `src/_data/repositories.yml`
- Social links: `src/_data/socials.yml`
