from slugkit import slugify


def test_basic_lowercasing_and_spaces():
    assert slugify("Hello World") == "hello-world"


def test_strips_punctuation():
    assert slugify("Hello, World!") == "hello-world"


def test_collapses_repeated_separators():
    assert slugify("a   ---  b") == "a-b"
