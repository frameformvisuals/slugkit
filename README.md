# slugkit

A tiny, dependency-free Python helper for turning text into URL-friendly slugs.

```python
from slugkit import slugify

slugify("Hello, World!")      # "hello-world"
slugify("  Café del Mar  ")   # "cafe-del-mar"
```

## Install

No dependencies — just copy `slugkit.py` into your project, or clone this repo.

## Develop

Run the tests with:

```bash
python -m pytest
```

## License

MIT
