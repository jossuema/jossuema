# CV

`cv.pdf` is the public CV served at [jossuema.tech/cv.pdf](https://jossuema.tech/cv.pdf).
It has no phone number and no references.

```bash
cd cv && pdflatex cv.tex && pdflatex cv.tex
cp cv.pdf ../website/public/cv.pdf   # keep both copies identical
```

Needs `resume.cls` (in this folder) and a LaTeX installation with
`lmodern`, `geometry`, `hyperref`, `tabularx` and `xcolor`.
